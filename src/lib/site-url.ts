import type { SiteSettingsRecord } from "./types";

const LOCAL_FALLBACK = "http://localhost:3000";

function normalizeUrl(value?: string | null): string | undefined {
  const trimmed = value?.trim().replace(/\/$/, "");

  if (!trimmed) return undefined;

  try {
    new URL(trimmed);
    return trimmed;
  } catch {
    return undefined;
  }
}

/** Canonical base from saved settings first, then site URL env. Never localhost. */
export function getCanonicalBase(
  settings?: SiteSettingsRecord | null,
): string | undefined {
  return (
    normalizeUrl(settings?.seoDefaults?.canonicalUrl) ??
    normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL)
  );
}

/** Absolute URL for metadata/robots/sitemap; local fallback only when unconfigured. */
export function getSiteUrl(settings?: SiteSettingsRecord | null): string {
  return getCanonicalBase(settings) ?? LOCAL_FALLBACK;
}
