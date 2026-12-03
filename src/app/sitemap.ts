import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { routes } from "@/lib/routes";



export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
