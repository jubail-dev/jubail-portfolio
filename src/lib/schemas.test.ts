import { describe, expect, it } from "vitest";

import {
  adminLoginSchema,
  contactMessageSchema,
  siteSettingsSchema,
} from "./schemas";
import { joinLines, splitLines, toProjectInput } from "./form-schemas";

describe("form schemas", () => {
  it("validates admin credentials without accepting blank passwords", () => {
    expect(
      adminLoginSchema.safeParse({ email: "owner@example.com", password: "x" })
        .success,
    ).toBe(true);
    expect(
      adminLoginSchema.safeParse({ email: "bad", password: "x" }).success,
    ).toBe(false);
    expect(
      adminLoginSchema.safeParse({ email: "owner@example.com", password: "" })
        .success,
    ).toBe(false);
  });

  it("normalizes contact email and rejects short messages", () => {
    const result = contactMessageSchema.parse({
      fullName: "A Visitor",
      email: "Visitor@Example.COM",
      subject: "Hello there",
      message: "This message is definitely long enough.",
    });

    expect(result.email).toBe("visitor@example.com");
    expect(
      contactMessageSchema.safeParse({
        fullName: "A",
        email: "visitor@example.com",
        subject: "Hello",
        message: "short",
      }).success,
    ).toBe(false);
  });

  it("rejects non-HTTP(S) URLs in saved settings", () => {
    const base = {
      websiteTitle: "Jubail Portfolio",
      websiteDescription: "A professional developer portfolio website.",
      themePreferences: { primaryColor: "", accentColor: "" },
      socialLinks: { github: "", linkedin: "", facebook: "", twitter: "" },
      seoDefaults: {
        metaTitle: "",
        metaDescription: "",
        ogImage: "",
        canonicalUrl: "",
      },
    };

    expect(siteSettingsSchema.safeParse(base).success).toBe(true);
    expect(
      siteSettingsSchema.safeParse({
        ...base,
        socialLinks: { ...base.socialLinks, github: "javascript:alert(1)" },
      }).success,
    ).toBe(false);
  });

  it("splits and joins textarea lines for project input", () => {
    expect(splitLines(" React \n\nNode ")).toEqual(["React", "Node"]);
    expect(joinLines(["React", "Node"])).toBe("React\nNode");

    const input = toProjectInput({
      title: "Portfolio API",
      slug: "portfolio-api",
      shortDescription: "A small Express and MongoDB portfolio backend.",
      description: "A detailed description that is long enough to pass.",
      coverImage: "https://example.com/cover.jpg",
      technologies: "Express\nMongoDB",
      category: "Backend",
      features: "Auth\nCRUD",
      status: "draft",
      isFeatured: false,
      featuredOrder: null,
    } as Parameters<typeof toProjectInput>[0]);

    expect(input.technologies).toEqual(["Express", "MongoDB"]);
    expect(input.features).toEqual(["Auth", "CRUD"]);
  });
});
