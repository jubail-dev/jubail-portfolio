import { afterEach, describe, expect, it, vi } from "vitest";

import { getCanonicalBase, getSiteUrl } from "./site-url";
import type { SiteSettingsRecord } from "./types";

function settingsWithCanonical(canonicalUrl: string) {
  return {
    seoDefaults: { canonicalUrl },
  } as unknown as SiteSettingsRecord;
}

describe("site URL helpers", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("prefers the saved canonical URL", () => {
    const settings = settingsWithCanonical("https://jubail.dev/");
    expect(getCanonicalBase(settings)).toBe("https://jubail.dev");
    expect(getSiteUrl(settings)).toBe("https://jubail.dev");
  });

  it("falls back to the site URL env and never emits localhost as canonical", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://portfolio.example.com");
    expect(getCanonicalBase(null)).toBe("https://portfolio.example.com");

    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(getCanonicalBase(null)).toBeUndefined();
    expect(getSiteUrl(null)).toBe("http://localhost:3000");
  });

  it("ignores malformed configured URLs", () => {
    expect(getCanonicalBase(settingsWithCanonical("not-a-url"))).toBeUndefined();
  });
});
