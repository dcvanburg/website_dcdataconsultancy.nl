import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-content";
import { blogPosts } from "@/lib/blog-posts";

const baseUrl = siteConfig.url;

const staticPages = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/voorbeelden", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/platform", priority: 0.95, changeFrequency: "monthly" as const },
  { path: "/platform/chat-met-je-data", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/platform/prognoses", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/platform/rapportages", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/platform/bouwen-op-je-data", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/platform/datawarehouse", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/inhuren", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/veiligheid", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/algemene-voorwaarden", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/inhuren/data-engineer", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/inhuren/data-analist", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/inhuren/analytics-engineer", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/inhuren/ai-engineer", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/over-ons", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/blog", priority: 0.85, changeFrequency: "weekly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries = staticPages.map((p) => ({
    url: `${baseUrl}${p.path === "/" ? "" : p.path}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  const blogEntries = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
