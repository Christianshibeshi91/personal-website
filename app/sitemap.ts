import type { MetadataRoute } from "next";
import { person, projects } from "@/lib/data";
import { slugify } from "@/lib/slug";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/about", "/work", "/who-is-christian-shibeshi", "/about-christian-shibeshi"];

  return [
    ...staticRoutes.map((path, i) => ({
      url: `${person.siteUrl}${path}`,
      lastModified: now,
      priority: i === 0 ? 1 : 0.8,
    })),
    ...projects.map((p) => ({
      url: `${person.siteUrl}/work/${slugify(p.title)}`,
      lastModified: now,
      priority: 0.6,
    })),
  ];
}
