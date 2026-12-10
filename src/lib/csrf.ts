const CSRF_COOKIE_NAME = "jubail_admin_csrf";

/** Reads the double-submit CSRF token from its non-HttpOnly cookie. */
export function getCsrfToken(): string | null {
  if (typeof document === "undefined") {
    return null;
  }

  const prefix = `${CSRF_COOKIE_NAME}=`;
  const cookie = document.cookie
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(prefix));

  if (!cookie) {
    return null;
  }

  try {
    return decodeURIComponent(cookie.slice(prefix.length));
  } catch {
    return null;
  }
}

/** Headers needed by the BFF for state-changing same-origin requests. */
export function getMutationHeaders(method: string): Record<string, string> {
  if (!["POST", "PUT", "PATCH", "DELETE"].includes(method.toUpperCase())) {
    return {};
  }

  const token = getCsrfToken();

  return token ? { "X-CSRF-Token": token } : {};
}
