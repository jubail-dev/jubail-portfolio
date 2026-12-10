/**
 * Authentication state for the admin area.
 *
 * The JWT is held only in an HttpOnly cookie set by the Next.js route
 * handlers. Browser code never reads, stores or broadcasts the token. This
 * module keeps a non-sensitive view of the session state and synchronises it
 * across tabs with a BroadcastChannel plus a localStorage epoch (neither
 * carries a credential).
 */

export type AuthStatus = "loading" | "authenticated" | "anonymous";

export interface AuthSnapshot {
  status: AuthStatus;
  expiresAt: number | null;
}

const SERVER_SNAPSHOT: AuthSnapshot = { status: "loading", expiresAt: null };
const LOADING_SNAPSHOT: AuthSnapshot = { status: "loading", expiresAt: null };

const AUTH_CHANGE_EVENT = "jubail-auth-change";
const EPOCH_KEY = "jubail_admin_auth_epoch";
const CHANNEL_NAME = "jubail-admin-auth";
const SESSION_ENDPOINT = "/api/auth/session";

/** Non-secret placeholder: the BFF, not the browser, supplies the real JWT. */
const COOKIE_SESSION_SENTINEL = "cookie-session";

let snapshot: AuthSnapshot = LOADING_SNAPSHOT;
const listeners = new Set<() => void>();
let started = false;
let inFlight: Promise<void> | null = null;
let expiryTimer: ReturnType<typeof setTimeout> | null = null;
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let channel: BroadcastChannel | null = null;

function setSnapshot(next: AuthSnapshot): void {
  if (
    next.status === snapshot.status &&
    next.expiresAt === snapshot.expiresAt
  ) {
    return;
  }

  snapshot = next;

  for (const listener of listeners) {
    listener();
  }
}

function getChannel(): BroadcastChannel | null {
  if (typeof window === "undefined" || typeof BroadcastChannel === "undefined") {
    return null;
  }

  if (!channel) {
    channel = new BroadcastChannel(CHANNEL_NAME);
  }

  return channel;
}

/** Publishes only a random epoch — never a token or any other secret. */
export function broadcastAuthChange(): void {
  if (typeof window === "undefined") {
    return;
  }

  const epoch = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  try {
    window.localStorage.setItem(EPOCH_KEY, epoch);
  } catch {
    // Storage may be unavailable; BroadcastChannel still covers other tabs.
  }

  getChannel()?.postMessage({ type: AUTH_CHANGE_EVENT, epoch });
}

function clearTimers(): void {
  if (expiryTimer) {
    clearTimeout(expiryTimer);
    expiryTimer = null;
  }

  if (retryTimer) {
    clearTimeout(retryTimer);
    retryTimer = null;
  }
}

function scheduleExpiry(expiresAt: number | null): void {
  if (expiryTimer) {
    clearTimeout(expiryTimer);
    expiryTimer = null;
  }

  if (!expiresAt) {
    return;
  }

  const delay = Math.max(1000, expiresAt * 1000 - Date.now() - 30_000);

  expiryTimer = setTimeout(() => {
    expiryTimer = null;
    void refreshSession();
  }, delay);
}

function scheduleRetry(): void {
  if (retryTimer) {
    return;
  }

  retryTimer = setTimeout(() => {
    retryTimer = null;
    void refreshSession();
  }, 10_000);
}

/** Asks the same-origin BFF to validate the HttpOnly cookie with the backend. */
export async function refreshSession(): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  if (inFlight) {
    return inFlight;
  }

  inFlight = (async () => {
    try {
      const response = await fetch(SESSION_ENDPOINT, {
        cache: "no-store",
        credentials: "same-origin",
      });
      if (response.status >= 500) {
        // BFF could not reach the backend: this is not evidence of logout.
        scheduleRetry();
        return;
      }

      const payload: unknown = await response.json().catch(() => null);
      const data =
        typeof payload === "object" && payload !== null
          ? (payload as Record<string, unknown>).data
          : null;
      const session =
        typeof data === "object" && data !== null
          ? (data as Record<string, unknown>)
          : null;

      const authenticated =
        response.ok &&
        typeof payload === "object" &&
        payload !== null &&
        (payload as Record<string, unknown>).success === true &&
        session?.authenticated === true;
      const expiresAt =
        typeof session?.expiresAt === "number" ? session.expiresAt : null;

      setSnapshot(
        authenticated
          ? { status: "authenticated", expiresAt }
          : { status: "anonymous", expiresAt: null },
      );

      clearTimers();
      scheduleExpiry(expiresAt);
    } catch {
      // A network failure is not proof of logout. Keep the last known state
      // and retry quietly so a flaky connection cannot bounce the admin.
      scheduleRetry();
    } finally {
      inFlight = null;
    }
  })();

  return inFlight;
}

function ensureStarted(): void {
  if (started || typeof window === "undefined") {
    return;
  }

  started = true;
  getChannel();
  void refreshSession();
}

/** Called after a successful login or logout in this tab. */
export function markAuthenticated(expiresAt: number | null): void {
  clearTimers();
  setSnapshot({ status: "authenticated", expiresAt });
  scheduleExpiry(expiresAt);
  broadcastAuthChange();
}

export function markAnonymous(): void {
  clearTimers();
  setSnapshot({ status: "anonymous", expiresAt: null });
  broadcastAuthChange();
}

/** Called when a proxied admin request is rejected as unauthenticated. */
export function notifyAuthRevoked(): void {
  markAnonymous();
}

export function subscribeToAuth(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  ensureStarted();
  listeners.add(callback);

  const onLocalChange = () => callback();
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === EPOCH_KEY) {
      void refreshSession();
    }
  };
  const onFocus = () => void refreshSession();
  const onVisibility = () => {
    if (!document.hidden) {
      void refreshSession();
    }
  };
  const onMessage = (event: MessageEvent) => {
    const data = event.data as { type?: unknown } | null;

    if (data && data.type === AUTH_CHANGE_EVENT) {
      void refreshSession();
    }
  };

  window.addEventListener(AUTH_CHANGE_EVENT, onLocalChange);
  window.addEventListener("storage", onStorage);
  window.addEventListener("focus", onFocus);
  document.addEventListener("visibilitychange", onVisibility);

  const activeChannel = getChannel();
  activeChannel?.addEventListener("message", onMessage);

  return () => {
    listeners.delete(callback);
    window.removeEventListener(AUTH_CHANGE_EVENT, onLocalChange);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("focus", onFocus);
    document.removeEventListener("visibilitychange", onVisibility);
    activeChannel?.removeEventListener("message", onMessage);
  };
}

export function getAuthSnapshot(): AuthSnapshot {
  return snapshot;
}

export function getAuthServerSnapshot(): AuthSnapshot {
  return SERVER_SNAPSHOT;
}

/**
 * Compatibility helper for existing admin components: it signals that a
 * cookie-backed session exists. The value is not a JWT and is ignored by the
 * BFF, which attaches the real token from the HttpOnly cookie itself.
 */
export function getValidToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return snapshot.status === "authenticated" ? COOKIE_SESSION_SENTINEL : null;
}

/** No token is ever stored in browser-accessible storage. */
export function getStoredToken(): null {
  return null;
}

export function clearToken(): void {
  markAnonymous();
}
