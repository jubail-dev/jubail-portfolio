import { describe, expect, it } from "vitest";

import { resolveSocialLinks } from "./social-links";
import type { PublicProfile, SiteSettingsRecord } from "./types";

const profile = {
  socialLinks: {
    github: "https://github.com/profile",
    linkedin: "",
  },
} as PublicProfile;

const settings = {
  socialLinks: {
    github: "https://github.com/settings",
    linkedin: "https://linkedin.com/in/settings",
    facebook: "https://facebook.com/settings",
  },
} as unknown as SiteSettingsRecord;

describe("resolveSocialLinks", () => {
  it("prefers profile values and fills gaps from settings", () => {
    expect(resolveSocialLinks(profile, settings)).toEqual({
      github: "https://github.com/profile",
      linkedin: "https://linkedin.com/in/settings",
      facebook: "https://facebook.com/settings",
    });
  });

  it("returns an empty object when nothing is saved", () => {
    expect(resolveSocialLinks(null, null)).toEqual({});
  });
});
