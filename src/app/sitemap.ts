export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [{ url: site.url, lastModified: now, priority: 1 }, { url: `${site.url}/resume`, lastModified: now, priority: 0.7 }];
}
