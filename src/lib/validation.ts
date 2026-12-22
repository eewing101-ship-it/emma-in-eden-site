import type { Product, ProductCategory, Video } from "@/types";

export const VALID_CATEGORIES: readonly ProductCategory[] = [
  "Pets",
  "Home",
  "Garden",
] as const;

export function isProductCategory(value: string): value is ProductCategory {
  return (VALID_CATEGORIES as readonly string[]).includes(value);
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateVideo(video: Video): string[] {
  const errors: string[] = [];

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(video.slug)) {
    errors.push(`Invalid video slug: "${video.slug}"`);
  }
  if (!video.title.trim()) {
    errors.push(`Video "${video.slug}" is missing a title`);
  }
  if (!video.screenshotSrc.trim()) {
    errors.push(`Video "${video.slug}" is missing screenshotSrc`);
  }
  if (Number.isNaN(Date.parse(video.publishedAt))) {
    errors.push(`Video "${video.slug}" has invalid publishedAt date`);
  }

  return errors;
}

export function validateProduct(product: Product): string[] {
  const errors: string[] = [];

  if (!product.id.trim()) {
    errors.push("Product is missing an id");
  }
  if (!product.name.trim()) {
    errors.push(`Product "${product.id}" is missing a name`);
  }
  if (!isProductCategory(product.category)) {
    errors.push(`Product "${product.id}" has invalid category`);
  }
  if (!product.videoSlug.trim()) {
    errors.push(`Product "${product.id}" is missing videoSlug`);
  }
  if (!isSafeHttpUrl(product.url)) {
    errors.push(`Product "${product.id}" has invalid or unsafe URL`);
  }

  return errors;
}
