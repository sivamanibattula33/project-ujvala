/**
 * Safe API fetch utility — prevents HTML "<!DOCTYPE" SyntaxError crashes.
 * Returns { data, error } instead of throwing.
 */
export async function apiFetch<T>(url: string, options?: RequestInit): Promise<{ data: T | null; error: string | null }> {
  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      return { data: null, error: `Server returned non-JSON response (status ${res.status}). Is the backend running on port 3000?` };
    }

    const json = await res.json();
    if (!res.ok || !json.success) {
      return { data: null, error: json.error || `Request failed (${res.status})` };
    }

    return { data: json.data, error: null };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    if (message.includes("fetch") || message.includes("Failed to fetch") || message.includes("ECONNREFUSED")) {
      return { data: null, error: "Cannot connect to backend. Please start the backend server." };
    }
    return { data: null, error: message };
  }
}

export const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api").replace(
  /\/+$/,
  ""
);
