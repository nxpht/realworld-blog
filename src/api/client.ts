import { useAuthStore } from "../store/authStore";
const BASE_URL = import.meta.env.VITE_API_URL;
export type FieldErrors = Record<string, string[]>;

export class ApiError extends Error {
  status: number;
  errors?: FieldErrors;

  constructor(message: string, status: number, errors?: FieldErrors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

type RequestOptions = {
  method?: "POST" | "GET" | "PUT" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
};
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token: string | null = useAuthStore.getState().token;
  const { method = "GET", body, signal } = options;
  const headers: Record<string, string> = {};
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers["Authorization"] = `Token ${token}`;
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: headers,
    body: body ? JSON.stringify(body) : undefined,
    signal,
  });
  if (!res.ok) {
    const data: { errors?: FieldErrors } | null = await res.json().catch(() => null);
    if (res.status === 401 && token) {
      useAuthStore.getState().logout();
      throw new ApiError("Your session has expired. Please sign in again.", 401, data?.errors);
    }
    throw new ApiError(getErrorMessage(res.status), res.status, data?.errors);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : (undefined as T);
}

function getErrorMessage(status: number): string {
  switch (status) {
    case 404:
      return "Not found.";
    case 401:
      return "Invalid credentials.";
    case 429:
      return "Too many requests. Please wait a little bit and try again.";
    default:
      return status >= 500
        ? "Server error. Please try again later."
        : `Request failed (${status}).`;
  }
}
