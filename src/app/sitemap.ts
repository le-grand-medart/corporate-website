
import type { MetadataRoute } from "next";
import { divisions } from "@/data/site";

const BASE_URL = "https://legrandmedart.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/divisions",
    "/services",
    "/projects",
    "/partners",
    "/news",
    "/careers",
    "/contact",
    "/leadership",
    "/resources",
    "/testimonials",
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${BASE_URL}${page}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.8,
  }));

  const divisionRoutes: MetadataRoute.Sitemap = divisions.map(
    (division) => ({
      url: `${BASE_URL}/divisions/${division.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...staticRoutes, ...divisionRoutes];
}
