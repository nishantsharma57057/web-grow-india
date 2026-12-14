import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { guides, guidePath } from "@/lib/guides";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/pricing", "/services", "/portfolio", "/about", "/contact",
    "/start-project", "/privacy", "/terms",
    ...guides.map(g => guidePath(g.slug)),
    ...industries.flatMap(i => ["basic", "pro"].map(tier => `/demos/${i.slug}/${tier}`)),
  ];
  return paths.map(path => ({ url: siteUrl + path }));
}
