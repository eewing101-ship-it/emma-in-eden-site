export type ProductCategory = "Pets" | "Home" | "Garden";

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  videoSlug: string;
  retailerLabel?: string;
  url: string;
  available?: boolean;
  freeFromBrand?: string;
  paidByBrand?: string;
}

export interface Video {
  slug: string;
  title: string;
  screenshotSrc: string;
  screenshotAlt: string;
  publishedAt: string;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}
