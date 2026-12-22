import type { Product, Video } from "@/types";

/**
 * Videos ordered newest first automatically by `getVideos()`.
 * Add close-up product frames only (no house photos or location details).
 */
export const videos: Video[] = [];

/**
 * Products featured in videos.
 * Do not include prices, Amazon star ratings, or customer reviews.
 */
export const products: Product[] = [];

export function getVideos(): Video[] {
  return [...videos].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
}

export function getVideoBySlug(slug: string): Video | undefined {
  return videos.find((video) => video.slug === slug);
}

export function getProductsByVideo(videoSlug: string): Product[] {
  return products.filter((product) => product.videoSlug === videoSlug);
}

export function getAllProducts(): Product[] {
  return products;
}
