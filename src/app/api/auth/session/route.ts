import { NextResponse, type NextRequest } from "next/server";
import {
  BACKEND_BASE_URL,
  CSRF_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  cookieOptions,
} from "@/lib/server/backend";

/** Returns only non-sensitive session facts — never the token. */
export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  const anonymous = (clearCookie: boolean) => {
    const response = NextResponse.json({
      success: true,
      message: "No active admin session.",
      data: { authenticated: false, expiresAt: null },
    });
    response.headers.set("Cache-Control", "no-store");

    if (clearCookie) {
      response.cookies.set(SESSION_COOKIE_NAME, "", cookieOptions(0, true));
      response.cookies.set(CSRF_COOKIE_NAME, "", cookieOptions(0, false));
    }

    return response;
  };

  if (!token) {
    return anonymous(false);
  }

  let response: Response;

  try {
    response = await fetch(`${BACKEND_BASE_URL}/api/auth/me`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to validate the session." },
      { status: 503 },
    );
  }

  if (response.status === 401 || response.status === 403) {
    return anonymous(true);
  }

  if (!response.ok) {
    return NextResponse.json(
      { success: false, message: "Unable to validate the session." },
      { status: 503 },
    );
  }

  const payload: unknown = await response.json().catch(() => null);
  const envelope =
    typeof payload === "object" && payload !== null
      ? (payload as Record<string, unknown>)
      : null;
  const data = envelope?.data as Record<string, unknown> | undefined;

  if (envelope?.success !== true || data?.role !== "admin") {
    return anonymous(true);
  }

  const result = NextResponse.json({
    success: true,
    message: "Admin session is valid.",
    data: {
      authenticated: true,
      expiresAt: typeof data.expiresAt === "number" ? data.expiresAt : null,
    },
  });
  result.headers.set("Cache-Control", "no-store");

  return result;
}
