import type { MetadataRoute } from "next";
import { posts } from "@/content/posts";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.7, lastModified: posts[0].date },
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
    { url: `${siteUrl}/politica-de-privacidade`, lastModified: "2026-08-06", priority: 0.2 },
  ];
}
