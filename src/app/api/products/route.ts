import type { NextRequest } from "next/server";
import { jsonError, jsonOk } from "@/lib/api-response";
import { listProducts } from "@/lib/repositories/catalog-repository";
import { isProductCategory } from "@/lib/validation";
import type { ProductCategory } from "@/types";

export async function GET(request: NextRequest) {
  const categoryParam = request.nextUrl.searchParams.get("category");
  const videoSlug = request.nextUrl.searchParams.get("video") ?? undefined;
  const query = request.nextUrl.searchParams.get("q") ?? undefined;

  let category: ProductCategory | undefined;
  if (categoryParam && categoryParam !== "All") {
    if (!isProductCategory(categoryParam)) {
      return jsonError("Invalid category. Use All, Pets, Home, or Garden.", 400);
    }
    category = categoryParam;
  }

  const products = await listProducts({ category, videoSlug, query });
  return jsonOk({ products });
}
