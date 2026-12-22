export type ProductCategory = "Pets" | "Home" | "Garden";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  videoSlug: string;
  url: string;
  /** Cut-out transparent PNG/WebP path under /public/images/products */
  imageSrc?: string;
  /** Optional scale adjustment relative to the circle container (default 0.85) */
  imageScale?: number;
  retailerLabel?: string;
  available?: boolean;
  freeFromBrand?: string;
  paidByBrand?: string;
  description?: string;
}

export interface Video {
  slug: string;
  title: string;
  /** Tall close-up screenshot path under /public/images/videos (no house photos) */
  screenshotSrc: string;
  screenshotAlt?: string;
  publishedAt: string;
}
