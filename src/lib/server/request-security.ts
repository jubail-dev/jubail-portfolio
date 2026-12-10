import { timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

const CSRF_COOKIE_NAME = "jubail_admin_csrf";
const CSRF_HEADER_NAME = "x-csrf-token";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export function isMutating(method: string): boolean {
  return MUTATING_METHODS.has(method.toUpperCase());
}

/**
 * Browser mutations always send Origin. When it is present it must be
 * same-origin; non-browser clients (tests, health checks) may omit it.
 */
export function hasValidOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");

  if (!origin) {
    return true;
  }

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

/** Constant-time double-submit check against the readable CSRF cookie. */
export function hasValidCsrf(request: NextRequest): boolean {
  const cookieValue = request.cookies.get(CSRF_COOKIE_NAME)?.value;
  const headerValue = request.headers.get(CSRF_HEADER_NAME);

  if (!cookieValue || !headerValue) {
    return false;
  }

  const cookieBuffer = Buffer.from(cookieValue, "utf8");
  const headerBuffer = Buffer.from(headerValue, "utf8");

  if (cookieBuffer.length !== headerBuffer.length) {
    return false;
  }

  return timingSafeEqual(cookieBuffer, headerBuffer);
}
