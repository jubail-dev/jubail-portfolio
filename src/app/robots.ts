import type { MetadataRoute } from "next";
import { safeSettings } from "@/lib/public-data";
import { getSiteUrl } from "@/lib/site-url";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await safeSettings();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/admin",
      },
    ],
    sitemap: `${getSiteUrl(settings)}/sitemap.xml`,
  };
}
