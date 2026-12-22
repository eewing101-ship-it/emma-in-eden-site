import { NextResponse } from "next/server";
import { jsonError } from "@/lib/api-response";
import { recordOutboundClick } from "@/lib/click-tracker";
import { findProductById } from "@/lib/repositories/catalog-repository";
import { isSafeHttpUrl } from "@/lib/validation";

interface RedirectRouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RedirectRouteContext) {
  const { id } = await context.params;
  const product = await findProductById(id);

  if (!product) {
    return jsonError("Product not found", 404);
  }

  if (product.available === false) {
    return jsonError("This product is no longer available.", 410);
  }

  if (!isSafeHttpUrl(product.url)) {
    return jsonError("Invalid product link", 500);
  }

  await recordOutboundClick({
    productId: product.id,
    videoSlug: product.videoSlug,
    category: product.category,
    retailerLabel: product.retailerLabel ?? "Shop on Amazon",
  });

  const response = NextResponse.redirect(product.url, 307);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}
