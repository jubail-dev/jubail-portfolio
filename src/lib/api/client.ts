
import { clearToken } from "@/lib/auth";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

/** Shared lifetime for public, non-sensitive GET data only. */
export const PUBLIC_REVALIDATE_SECONDS = 60;

/** Options for genuinely public reads; admin/auth/contact stay uncached. */
export const publicReadOptions = {
  cache: "force-cache",
  revalidate: PUBLIC_REVALIDATE_SECONDS,
} as const;

export type ApiSuccess<T> = {
  success: true;
  message: string;
  data: T;
};

export type ApiFailure = {
  success: false;
  message: string;
};

export type ApiEnvelope<T> = ApiSuccess<T> | ApiFailure;

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface ApiRequestOptions {
  method?: HttpMethod;
  body?: unknown;
  token?: string | null;
  query?: Record<string, QueryValue>;
  signal?: AbortSignal;
  cache?: RequestCache;
  revalidate?: number;
}

export type QueryValue = string | number | boolean | null | undefined;

function buildUrl(
  path: string,
  query?: Record<string, QueryValue>,
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
}

function isEnvelope(value: unknown): value is ApiEnvelope<unknown> {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.success === "boolean" &&
    typeof candidate.message === "string"
  );
}

async function unwrap<T>(response: Response): Promise<T> {
  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new ApiError(
      "The server returned an invalid response.",
      response.status,
    );
  }

  if (!isEnvelope(payload)) {
    throw new ApiError(
      "The server returned an unexpected response.",
      response.status,
    );
  }

  if (!payload.success) {
    throw new ApiError(
      payload.message || "Request failed.",
      response.status,
    );
  }

  return payload.data as T;
}

/** Shared fetch wrapper for every JSON request to the portfolio API. */
export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  let response: Response;

  try {
    response = await fetch(buildUrl(path, options.query), {
      method: options.method ?? "GET",
      headers,
      body:
        options.body === undefined
          ? undefined
          : JSON.stringify(options.body),
      cache: options.cache ?? "no-store",
      ...(options.revalidate !== undefined
        ? { next: { revalidate: options.revalidate } }
        : {}),
      signal: options.signal,
    });
  } catch {
    throw new ApiError(
      "Unable to reach the server. Please try again.",
      0,
    );
  }

  // Clear the stored token only when an authenticated request fails.
  if (
    options.token &&
    (response.status === 401 || response.status === 403)
  ) {
    clearToken();
  }

  return unwrap<T>(response);
}

/**
 * Multipart upload wrapper. Never sets Content-Type manually — the browser
 * must set the boundary for FormData.
 */
export async function uploadFile<T>(
  path: string,
  formData: FormData,
  token: string,
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(buildUrl(path), {
      method: "POST",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: formData,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Unable to reach the server. Please try again.",
      0,
    );
  }

  if (response.status === 401 || response.status === 403) {
    clearToken();
  }

  return unwrap<T>(response);
}

export function isAuthError(error: unknown): boolean {
  return (
    error instanceof ApiError &&
    (error.status === 401 || error.status === 403)
  );
}

export function getApiErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong.";
}
