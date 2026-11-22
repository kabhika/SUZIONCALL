import type { MetadataRoute } from "next";
import { siteConfig, areaPages } from "@/site.config";
import { getBlogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.brand.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/book",
    "/fleets",
    "/caravan",
    "/transition-adapters",
    "/blog",
    "/guides/suzi-cable",
    "/guides/trailer-lights-not-working",
    "/areas",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/book" ? 0.9 : 0.7,
  }));

  const areaEntries: MetadataRoute.Sitemap = areaPages.map((area) => ({
    url: `${base}/areas/${area.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const blogEntries: MetadataRoute.Sitemap = getBlogPosts().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.updated ? new Date(`${post.updated}T00:00:00+11:00`) : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...entries, ...areaEntries, ...blogEntries];
}
