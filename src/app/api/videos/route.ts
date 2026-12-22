import type { NextRequest } from "next/server";
import { jsonError, jsonOk } from "@/lib/api-response";
import { listVideos } from "@/lib/repositories/catalog-repository";

export async function GET(request: NextRequest) {
  const limitParam = request.nextUrl.searchParams.get("limit");
  let limit: number | undefined;

  if (limitParam !== null) {
    const parsed = Number.parseInt(limitParam, 10);
    if (Number.isNaN(parsed) || parsed < 1 || parsed > 100) {
      return jsonError("limit must be an integer between 1 and 100", 400);
    }
    limit = parsed;
  }

  const videos = await listVideos(limit);
  return jsonOk({ videos });
}
