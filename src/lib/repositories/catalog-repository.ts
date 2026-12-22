import { products, videos } from "@/lib/catalog";
import type { Product, ProductCategory, Video } from "@/types";

export interface ProductFilterOptions {
  category?: ProductCategory;
  videoSlug?: string;
  query?: string;
}

export interface VideoWithProducts extends Video {
  products: Product[];
}

export async function listVideos(limit?: number): Promise<Video[]> {
  const sorted = [...videos].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  if (typeof limit === "number" && limit > 0) {
    return sorted.slice(0, limit);
  }

  return sorted;
}

export async function findVideoBySlug(
  slug: string,
): Promise<Video | undefined> {
  return videos.find((video) => video.slug === slug);
}

export async function findVideoWithProducts(
  slug: string,
): Promise<VideoWithProducts | undefined> {
  const video = await findVideoBySlug(slug);
  if (!video) {
    return undefined;
  }

  const videoProducts = await listProducts({ videoSlug: slug });
  return { ...video, products: videoProducts };
}

export async function listProducts(
  options: ProductFilterOptions = {},
): Promise<Product[]> {
  const { category, videoSlug, query } = options;
  const normalizedQuery = query?.trim().toLowerCase();

  return products.filter((product) => {
    if (category && product.category !== category) {
      return false;
    }
    if (videoSlug && product.videoSlug !== videoSlug) {
      return false;
    }
    if (normalizedQuery) {
      const haystack =
        `${product.name} ${product.description} ${product.category}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export async function findProductById(
  id: string,
): Promise<Product | undefined> {
  return products.find((product) => product.id === id);
}
