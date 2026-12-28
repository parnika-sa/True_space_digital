import type { MetadataRoute } from "next";
import { getSiteUrl, SITEMAP_GROUPS } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const lastModified = new Date("2026-12-27T00:00:00.000Z");

  const uniquePaths = new Set<string>();
  for (const group of SITEMAP_GROUPS) {
    for (const link of group.links) {
      uniquePaths.add(link.href);
    }
  }

  return Array.from(uniquePaths).map((path) => ({
    url: path === "/" ? baseUrl : `${baseUrl}${path}`,
    lastModified,
    changeFrequency:
      path === "/" || path === "/insights" || path === "/services"
        ? "weekly"
        : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/services") ? 0.85 : 0.7,
  }));
}
