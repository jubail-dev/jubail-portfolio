import { beforeEach, describe, expect, it, vi } from "vitest";
import type { NextRequest } from "next/server";
import { GET, POST } from "./[...path]/route";

interface FakeRequestOptions {
  path: string[];
  url: string;
  method?: "GET" | "POST";
  headers?: Record<string, string>;
  cookies?: Record<string, string>;
  body?: unknown;
}

function makeRequest({
  path,
  url,
  method = "GET",
  headers = {},
  cookies = {},
  body,
}: FakeRequestOptions) {
  const request = {
    url,
    method,
    headers: new Headers(headers),
    cookies: {
      get: (name: string) =>
        cookies[name] ? { name, value: cookies[name] } : undefined,
    },
    nextUrl: new URL(url),
    arrayBuffer: async () =>
      new TextEncoder().encode(JSON.stringify(body ?? {})).buffer,
  } as unknown as NextRequest;

  return {
    request,
    context: { params: Promise.resolve({ path }) },
  };
}

function mockBackend() {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      status: 200,
      headers: new Headers({ "content-type": "application/json" }),
      arrayBuffer: async () =>
        new TextEncoder().encode(
          JSON.stringify({ success: true, message: "ok", data: {} }),
        ).buffer,
    }),
  );
}

const ORIGIN = "http://localhost:3000";

describe("BFF proxy route", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
    mockBackend();
  });

  it("attaches the HttpOnly cookie token and ignores a client Authorization header", async () => {
    const { request, context } = makeRequest({
      path: ["admin", "messages"],
      url: `${ORIGIN}/api/proxy/admin/messages`,
      headers: {
        authorization: "Bearer attacker-controlled",
        cookie: "jubail_admin_session=attacker-cookie",
      },
      cookies: { jubail_admin_session: "real-cookie-token" },
    });

    const response = await GET(request, context);

    expect(response.status).toBe(200);
    const [, init] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    const headers = init.headers as Headers;
    expect(headers.get("Authorization")).toBe("Bearer real-cookie-token");
    expect(headers.get("Authorization")).not.toContain("attacker");
    expect(headers.has("Cookie")).toBe(false);
  });

  it("requires a CSRF token for mutations", async () => {
    const { request, context } = makeRequest({
      path: ["admin", "projects"],
      url: `${ORIGIN}/api/proxy/admin/projects`,
      method: "POST",
      headers: { origin: ORIGIN },
      cookies: { jubail_admin_session: "real-cookie-token" },
      body: {},
    });

    const response = await POST(request, context);

    expect(response.status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("allows unauthenticated public mutations without a CSRF cookie", async () => {
    const { request, context } = makeRequest({
      path: ["analytics", "visit"],
      url: `${ORIGIN}/api/proxy/analytics/visit`,
      method: "POST",
      headers: { origin: ORIGIN },
      body: {},
    });

    const response = await POST(request, context);

    expect(response.status).toBe(200);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("forwards a mutation with a valid CSRF token", async () => {
    const { request, context } = makeRequest({
      path: ["admin", "projects"],
      url: `${ORIGIN}/api/proxy/admin/projects`,
      method: "POST",
      headers: { origin: ORIGIN, "x-csrf-token": "csrf-value" },
      cookies: {
        jubail_admin_session: "real-cookie-token",
        jubail_admin_csrf: "csrf-value",
      },
      body: { title: "New" },
    });

    const response = await POST(request, context);

    expect(response.status).toBe(200);
    expect(fetch).toHaveBeenCalledTimes(1);
    const [url] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    expect(new URL(String(url)).pathname).toBe("/api/admin/projects");
  });

  it("strips the client-side /api segment before forwarding", async () => {
    const { request, context } = makeRequest({
      path: ["api", "analytics", "visit"],
      url: `${ORIGIN}/api/proxy/api/analytics/visit`,
    });

    const response = await GET(request, context);

    expect(response.status).toBe(200);
    const [url] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    expect(new URL(String(url)).pathname).toBe("/api/analytics/visit");
  });

  it("rejects path traversal segments", async () => {
    const { request, context } = makeRequest({
      path: ["..", "admin"],
      url: `${ORIGIN}/api/proxy/../admin`,
    });

    const response = await GET(request, context);

    expect(response.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("rejects a cross-origin mutation", async () => {
    const { request, context } = makeRequest({
      path: ["analytics", "visit"],
      url: `${ORIGIN}/api/proxy/analytics/visit`,
      method: "POST",
      headers: {
        origin: "https://evil.example.com",
        "x-csrf-token": "csrf-value",
      },
      cookies: { jubail_admin_csrf: "csrf-value" },
    });

    const response = await POST(request, context);

    expect(response.status).toBe(403);
    expect(fetch).not.toHaveBeenCalled();
  });
});
