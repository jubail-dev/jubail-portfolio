import { NextResponse, type NextRequest } from "next/server";
import {
  BACKEND_BASE_URL,
  CSRF_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  cookieOptions,
} from "@/lib/server/backend";
import { hasValidCsrf, hasValidOrigin } from "@/lib/server/request-security";

export async function POST(request: NextRequest) {
  if (!hasValidOrigin(request) || !hasValidCsrf(request)) {
    return NextResponse.json(
      { success: false, message: "Invalid logout request." },
      { status: 403 },
    );
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (token) {
    try {
      // Ask the backend to revoke the token before dropping the cookie so
      // previously opened tabs cannot keep using a copied session.
      await fetch(`${BACKEND_BASE_URL}/api/auth/logout`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });
    } catch {
      // Still clear the local session if the backend is unreachable; the
      // token expires on its own and other paths revoke it when possible.
    }
  }

  const result = NextResponse.json({
    success: true,
    message: "You have been signed out.",
    data: { authenticated: false },
  });

  result.cookies.set(SESSION_COOKIE_NAME, "", cookieOptions(0, true));
  result.cookies.set(CSRF_COOKIE_NAME, "", cookieOptions(0, false));

  return result;
}
