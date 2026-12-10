import { beforeEach, describe, expect, it, vi } from "vitest";
import type { NextRequest } from "next/server";
import { POST as login } from "./login/route";
import { POST as logout } from "./logout/route";
import { GET as session } from "./session/route";

interface FakeRequestOptions {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  cookies?: Record<string, string>;
  body?: unknown;
}

function makeRequest({
  url,
  method = "GET",
  headers = {},
  cookies = {},
  body,
}: FakeRequestOptions): NextRequest {
  return {
    url,
    method,
    headers: new Headers(headers),
    cookies: {
      get: (name: string) =>
        cookies[name] ? { name, value: cookies[name] } : undefined,
    },
    nextUrl: new URL(url),
    json: async () => body,
    arrayBuffer: async () =>
      new TextEncoder().encode(JSON.stringify(body ?? {})).buffer,
  } as unknown as NextRequest;
}

const ORIGIN = "http://localhost:3000";

function mockBackend(status: number, data: unknown) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: status >= 200 && status < 300,
      status,
      json: async () => ({
        success: status < 400,
        message: status < 400 ? "ok" : "denied",
        data,
      }),
    }),
  );
}

describe("auth route handlers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it("sets HttpOnly cookies and never returns the JWT to JavaScript", async () => {
    mockBackend(200, {
      token: "header.payload.signature",
      expiresAt: Math.floor(Date.now() / 1000) + 86400,
    });

    const response = await login(
      makeRequest({
        url: `${ORIGIN}/api/auth/login`,
        method: "POST",
        headers: { origin: ORIGIN, "content-type": "application/json" },
        body: { email: "owner@example.com", password: "pw" },
      }),
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body.data.authenticated).toBe(true);
    expect(JSON.stringify(body)).not.toContain("header.payload.signature");

    const setCookie = response.headers.get("set-cookie") ?? "";
    expect(setCookie).toContain("jubail_admin_session=");
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie.toLowerCase()).toContain("samesite=lax");
    expect(setCookie).toContain("Path=/");
    expect(setCookie).toContain("Max-Age=");
    expect(setCookie).not.toContain("Domain=");
  });

  it("rejects a cross-origin login", async () => {
    mockBackend(200, {});

    const response = await login(
      makeRequest({
        url: `${ORIGIN}/api/auth/login`,
        method: "POST",
        headers: { origin: "https://evil.example.com" },
        body: { email: "owner@example.com", password: "pw" },
      }),
    );

    expect(response.status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("revokes the cookie-backed token on logout", async () => {
    mockBackend(200, null);

    const response = await logout(
      makeRequest({
        url: `${ORIGIN}/api/auth/logout`,
        method: "POST",
        headers: { origin: ORIGIN, "x-csrf-token": "csrf-value" },
        cookies: {
          jubail_admin_session: "real-token",
          jubail_admin_csrf: "csrf-value",
        },
      }),
    );

    expect(response.status).toBe(200);
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("/api/auth/logout"),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: "Bearer real-token",
        }),
      }),
    );
    expect(response.headers.get("set-cookie")).toContain("Max-Age=0");
  });

  it("requires a CSRF token for logout", async () => {
    mockBackend(200, null);

    const response = await logout(
      makeRequest({
        url: `${ORIGIN}/api/auth/logout`,
        method: "POST",
        headers: { origin: ORIGIN },
        cookies: { jubail_admin_session: "real-token" },
      }),
    );

    expect(response.status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("reports only verified session facts and clears a revoked cookie", async () => {
    mockBackend(200, { role: "admin", expiresAt: 12345 });

    const valid = await session(
      makeRequest({
        url: `${ORIGIN}/api/auth/session`,
        cookies: { jubail_admin_session: "real-token" },
      }),
    );
    const validBody = await valid.json();

    expect(validBody.data).toEqual({ authenticated: true, expiresAt: 12345 });
    expect(JSON.stringify(validBody)).not.toContain("real-token");

    mockBackend(401, null);
    const revoked = await session(
      makeRequest({
        url: `${ORIGIN}/api/auth/session`,
        cookies: { jubail_admin_session: "revoked-token" },
      }),
    );
    const revokedBody = await revoked.json();

    expect(revokedBody.data.authenticated).toBe(false);
    expect(revoked.headers.get("set-cookie")).toContain("Max-Age=0");
  });

  it("returns anonymous without contacting the backend when no cookie exists", async () => {
    mockBackend(200, {});

    const response = await session(
      makeRequest({ url: `${ORIGIN}/api/auth/session` }),
    );

    expect((await response.json()).data.authenticated).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
  });
});
