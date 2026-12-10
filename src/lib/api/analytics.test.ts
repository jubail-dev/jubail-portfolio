import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/auth", () => ({ notifyAuthRevoked: vi.fn() }));
vi.mock("@/lib/csrf", () => ({ getMutationHeaders: vi.fn(() => ({})) }));

import {
  trackProjectView,
  trackResumeDownload,
  trackVisit,
} from "./analytics";

describe("analytics requests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        status: 200,
        ok: true,
        json: async () => ({ success: true, message: "ok", data: null }),
      }),
    );
  });

  it("sends owner identity only through the BFF cookie, not a client flag", async () => {
    await Promise.all([
      trackVisit(),
      trackProjectView("project-id"),
      trackResumeDownload(),
    ]);

    const calls = vi.mocked(fetch).mock.calls as [string, RequestInit][];

    expect(calls).toHaveLength(3);
    expect(calls.map(([url]) => new URL(url).pathname)).toEqual([
      "/api/proxy/api/analytics/visit",
      "/api/proxy/api/analytics/project-view",
      "/api/proxy/api/analytics/resume-download",
    ]);

    for (const [, init] of calls) {
      const headers = init.headers as Record<string, string>;
      expect(headers.Authorization).toBeUndefined();
      expect(JSON.stringify(init.body ?? {})).not.toContain("admin");
    }

    expect(JSON.stringify(calls[1][1].body)).toContain("project-id");
  });
});
