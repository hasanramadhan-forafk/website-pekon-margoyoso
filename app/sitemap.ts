import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/news";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles();
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/profil`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/wisata`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/berita`, changeFrequency: "weekly", priority: 0.8 },
    ...articles.map((a) => ({
      url: `${siteUrl}/berita/${a.slug.current}`,
      lastModified: new Date(a.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
