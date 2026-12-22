import { jsonError, jsonOk } from "@/lib/api-response";
import { findProductById } from "@/lib/repositories/catalog-repository";

interface ProductRouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: ProductRouteContext) {
  const { id } = await context.params;
  const product = await findProductById(id);

  if (!product) {
    return jsonError("Product not found", 404);
  }

  return jsonOk({ product });
}
