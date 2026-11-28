const BASE_URL = import.meta.env.VITE_API_URL;
export async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { signal });
  if (!res.ok) {
    throw new Error(getErrorMessage(res.status));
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
