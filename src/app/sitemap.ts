import type { MetadataRoute } from "next";
import { listVideos } from "@/lib/repositories/catalog-repository";
import { siteConfig } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const videos = await listVideos();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/videos`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.siteUrl}/shop`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.siteUrl}/disclosure`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  const videoRoutes: MetadataRoute.Sitemap = videos.map((video) => ({
    url: `${siteConfig.siteUrl}/videos/${video.slug}`,
    lastModified: video.publishedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...videoRoutes];
}
