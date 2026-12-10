import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth", () => ({ notifyAuthRevoked: vi.fn() }));
vi.mock("@/lib/csrf", () => ({
  getMutationHeaders: vi.fn(() => ({ "X-CSRF-Token": "csrf-token" })),
}));

import { notifyAuthRevoked } from "@/lib/auth";
import { getMutationHeaders } from "@/lib/csrf";
import { apiRequest, uploadFile } from "./client";

function mockResponse(status = 200) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      status,
      ok: status >= 200 && status < 300,
      json: async () => ({
        success: status < 400,
        message: status < 400 ? "ok" : "denied",
        data: {},
      }),
    }),
  );
}

describe("same-origin API client", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
    mockResponse();
  });

  it("routes backend calls through the BFF without a JavaScript token", async () => {
    await apiRequest("/api/admin/projects", { method: "POST", body: {} });

    const [url, init] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    expect(new URL(url).pathname).toBe("/api/proxy/api/admin/projects");
    expect((init.headers as Record<string, string>).Authorization).toBeUndefined();
    expect((init.headers as Record<string, string>)["X-CSRF-Token"]).toBe(
      "csrf-token",
    );
    expect(init.credentials).toBe("same-origin");
    expect(getMutationHeaders).toHaveBeenCalledWith("POST");
  });

  it("uses the dedicated auth route handlers for login", async () => {
    await apiRequest("/api/auth/login", {
      method: "POST",
      body: { email: "owner@example.com", password: "pw" },
    });

    const [url] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    expect(new URL(url).pathname).toBe("/api/auth/login");
  });

  it("marks the session anonymous when a proxied request is rejected", async () => {
    mockResponse(401);

    await expect(apiRequest("/api/admin/projects")).rejects.toThrow();
    expect(notifyAuthRevoked).toHaveBeenCalledTimes(1);
  });

  it("does not send an Authorization header for uploads", async () => {
    const formData = new FormData();
    formData.append("file", new Blob(["test"]), "test.txt");

    await uploadFile("/api/admin/upload/image", formData, "client-token");

    const [url, init] = vi.mocked(fetch).mock.calls[0] as [string, RequestInit];
    expect(url).toContain("/api/proxy/api/admin/upload/image");
    expect((init.headers as Record<string, string>).Authorization).toBeUndefined();
  });
});
