import type { PublicProfile, SiteSettingsRecord, SocialLinks } from "./types";

const KEYS = ["github", "linkedin", "facebook", "twitter"] as const;

/**
 * One resolved set of social links for public rendering. Profile values take
 * precedence; settings values are a fallback so either saved source works.
 */
export function resolveSocialLinks(
  profile?: PublicProfile | null,
  settings?: SiteSettingsRecord | null,
): SocialLinks {
  const resolved: SocialLinks = {};

  for (const key of KEYS) {
    const value = profile?.socialLinks?.[key] || settings?.socialLinks?.[key];

    if (value) resolved[key] = value;
  }

  return resolved;
}
