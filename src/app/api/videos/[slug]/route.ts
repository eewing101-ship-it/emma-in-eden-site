import { jsonError, jsonOk } from "@/lib/api-response";
import { findVideoWithProducts } from "@/lib/repositories/catalog-repository";

interface VideoRouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, context: VideoRouteContext) {
  const { slug } = await context.params;
  const video = await findVideoWithProducts(slug);

  if (!video) {
    return jsonError("Video not found", 404);
  }

  return jsonOk({ video });
}
