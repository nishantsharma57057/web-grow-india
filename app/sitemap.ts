import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";

const baseUrl = "https://webgrowindia.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/services",
    "/pricing",
    "/portfolio",
    "/about",
    "/contact",
    "/start-project",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const demoPages = industries.flatMap((industry) => [
    {
      url: `${baseUrl}/demos/${industry.slug}/basic`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/demos/${industry.slug}/pro`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
  ]);

  return [...staticPages, ...demoPages];
}
