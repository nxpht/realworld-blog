const BASE_URL = import.meta.env.VITE_API_URL;

export class ApiError extends Error {
  status: number;
  errors?: FieldErrors;

  constructor(message: string, status: number, errors?: FieldErrors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}
type FieldErrors = Record<string, string[]>;

type RequestOptions = {
  method?: "POST" | "GET" | "PUT";
  body?: unknown;
  signal?: AbortSignal;
};
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, signal } = options;
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal,
  });
  if (!res.ok) {
    const data: { errors?: FieldErrors } | null = await res.json().catch(() => null);
    throw new ApiError(getErrorMessage(res.status), res.status, data?.errors);
  }
  return res.json();
}

function getErrorMessage(status: number): string {
  switch (status) {
    case 404:
      return "Not found.";
    case 429:
      return "Too many requests. Please wait a little bit and try again.";
    default:
      return status >= 500
        ? "Server error. Please try again later."
        : `Request failed (${status}).`;
  }
}
