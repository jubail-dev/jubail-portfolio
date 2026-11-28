const TOKEN_STORAGE_KEY = "jubail_admin_token";
const AUTH_CHANGE_EVENT = "jubail-auth-change";

/** Notifies client subscribers when the stored token is added or removed. */
export function notifyAuthChange(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function subscribeToAuth(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/**
 * JWT-only auth: the backend returns a Bearer token and does not set an
 * HttpOnly cookie. The token is kept in sessionStorage so it survives a
 * refresh but is cleared when the browser session ends.
 *
 * Trade-off: sessionStorage is readable by JavaScript, so an XSS flaw could
 * expose the token. The backend remains the real authorization boundary —
 * every protected request is verified server-side with `verifyAdmin`.
 */
export function getStoredToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
}

export function storeToken(token: string): void {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  notifyAuthChange();
}

export function clearToken(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  notifyAuthChange();
}

export function isTokenExpired(token: string): boolean {
  try {
    const payloadSegment = token.split(".")[1];

    if (!payloadSegment) {
      return true;
    }

    const normalized = payloadSegment.replace(/-/g, "+").replace(/_/g, "/");
    const decoded: unknown = JSON.parse(window.atob(normalized));

    if (typeof decoded !== "object" || decoded === null) {
      return true;
    }

    const expiry = (decoded as Record<string, unknown>).exp;

    if (typeof expiry !== "number") {
      return false;
    }

    return expiry * 1000 <= Date.now();
  } catch {
    return true;
  }
}

/** Returns a token only when one exists and has not expired. */
export function getValidToken(): string | null {
  const token = getStoredToken();

  if (!token) {
    return null;
  }

  if (typeof window === "undefined") {
    return token;
  }

  return isTokenExpired(token) ? null : token;
}
