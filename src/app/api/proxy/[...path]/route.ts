import { NextResponse, type NextRequest } from "next/server";
import {
  BACKEND_BASE_URL,
  CSRF_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  cookieOptions,
} from "@/lib/server/backend";
import {
  hasValidCsrf,
  hasValidOrigin,
  isMutating,
} from "@/lib/server/request-security";

const SAFE_SEGMENT = /^[A-Za-z0-9_-]+$/;

/**
 * Same-origin tunnel to the Express backend. The browser sends no token and
 * no cookie to the backend directly: this handler attaches the JWT from the
 * HttpOnly cookie server-side and strips any client-supplied credentials.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return forward(request, context);
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return forward(request, context);
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return forward(request, context);
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return forward(request, context);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return forward(request, context);
}

async function forward(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse> {
  const { path } = await context.params;

  if (
    !Array.isArray(path) ||
    path.length === 0 ||
    path.some((segment) => !SAFE_SEGMENT.test(segment))
  ) {
    return NextResponse.json(
      { success: false, message: "Invalid API path." },
      { status: 400 },
    );
  }

  // Client URLs are /api/proxy/api/<endpoint>; the Express API already
  // supplies the /api prefix.
  const segments = path[0] === "api" ? path.slice(1) : path;

  if (segments.length === 0) {
    return NextResponse.json(
      { success: false, message: "Invalid API path." },
      { status: 400 },
    );
  }

  if (!hasValidOrigin(request)) {
    return NextResponse.json(
      { success: false, message: "Invalid request origin." },
      { status: 403 },
    );
  }

  const sessionToken = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  // Public mutations (visits, contact) are unauthenticated and have no
  // session to protect. Authenticated mutations require the double-submit
  // token; the Origin check above applies to every mutation.
  if (isMutating(request.method) && sessionToken && !hasValidCsrf(request)) {
    return NextResponse.json(
      { success: false, message: "Invalid CSRF token." },
      { status: 403 },
    );
  }

  const target = new URL(`${BACKEND_BASE_URL}/api/${segments.join("/")}`);

  for (const [key, value] of request.nextUrl.searchParams) {
    target.searchParams.set(key, value);
  }

  const headers = new Headers({
    Accept: request.headers.get("accept") ?? "application/json",
  });

  const contentType = request.headers.get("content-type");

  if (contentType) {
    headers.set("Content-Type", contentType);
  }

  if (sessionToken) {
    headers.set("Authorization", `Bearer ${sessionToken}`);
  }

  const body =
    request.method === "GET" || request.method === "HEAD"
      ? undefined
      : await request.arrayBuffer();

  let upstream: Response;

  try {
    upstream = await fetch(target, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
      redirect: "manual",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to reach the server. Please try again.",
      },
      { status: 502 },
    );
  }

  const payload = await upstream.arrayBuffer();
  const responseHeaders = new Headers();
  const upstreamContentType = upstream.headers.get("content-type");

  if (upstreamContentType) {
    responseHeaders.set("content-type", upstreamContentType);
  }

  responseHeaders.set("Cache-Control", "no-store");

  const result = new NextResponse(payload, {
    status: upstream.status,
    headers: responseHeaders,
  });

  // A revoked or expired session is dropped from the browser as well.
  if (
    (upstream.status === 401 || upstream.status === 403) &&
    sessionToken &&
    (segments[0] === "admin" || segments[0] === "auth")
  ) {
    result.cookies.set(SESSION_COOKIE_NAME, "", cookieOptions(0, true));
    result.cookies.set(CSRF_COOKIE_NAME, "", cookieOptions(0, false));
  }

  return result;
}
