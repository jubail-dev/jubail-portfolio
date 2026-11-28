import type { MetadataRoute } from "next";
import { safePublishedProjects, safeSettings } from "@/lib/public-data";
import { getSiteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, projects] = await Promise.all([
    safeSettings(),
    safePublishedProjects(),
  ]);

  const base = getSiteUrl(settings);

  return [
    { url: base },
    { url: `${base}/projects` },
    ...projects.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: new Date(project.updatedAt ?? project.createdAt ?? Date.now()),
    })),
  ];
}
