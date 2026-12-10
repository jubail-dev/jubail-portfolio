import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import {
  BACKEND_BASE_URL,
  CSRF_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  cookieOptions,
} from "@/lib/server/backend";
import { hasValidOrigin } from "@/lib/server/request-security";

interface LoginPayload {
  token?: unknown;
  expiresAt?: unknown;
}

export async function POST(request: NextRequest) {
  if (!hasValidOrigin(request)) {
    return NextResponse.json(
      { success: false, message: "Invalid request origin." },
      { status: 403 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const credentials = body as Record<string, unknown> | null;

  if (
    !credentials ||
    typeof credentials.email !== "string" ||
    typeof credentials.password !== "string"
  ) {
    return NextResponse.json(
      { success: false, message: "Invalid email or password." },
      { status: 400 },
    );
  }

  let response: Response;

  try {
    response = await fetch(`${BACKEND_BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Unable to reach the server. Please try again." },
      { status: 502 },
    );
  }

  const payload: unknown = await response.json().catch(() => null);
  const envelope =
    typeof payload === "object" && payload !== null
      ? (payload as Record<string, unknown>)
      : null;
  const data = envelope?.data as LoginPayload | undefined;

  if (!response.ok || envelope?.success !== true || typeof data?.token !== "string") {
    return NextResponse.json(
      {
        success: false,
        message:
          typeof envelope?.message === "string"
            ? envelope.message
            : "Login failed.",
      },
      { status: response.ok ? 401 : response.status },
    );
  }

  const expiresAt =
    typeof data.expiresAt === "number" ? data.expiresAt : null;
  const maxAge = expiresAt
    ? Math.max(1, Math.floor(expiresAt - Date.now() / 1000))
    : 24 * 60 * 60;
  const csrfToken = randomUUID();

  // The backend JWT is written straight to an HttpOnly cookie. It is never
  // included in the JSON response and is never readable by client JS.
  const result = NextResponse.json({
    success: true,
    message: typeof envelope.message === "string" ? envelope.message : "Signed in.",
    data: { authenticated: true, expiresAt, epoch: randomUUID() },
  });

  result.cookies.set(
    SESSION_COOKIE_NAME,
    data.token,
    cookieOptions(maxAge, true),
  );
  result.cookies.set(
    CSRF_COOKIE_NAME,
    csrfToken,
    cookieOptions(maxAge, false),
  );

  return result;
}
