export interface OutboundClickEvent {
  productId: string;
  videoSlug: string;
  category: string;
  retailerLabel: string;
}

/**
 * Placeholder hook for privacy-safe outbound click tracking.
 * Does not store IP addresses, user agents, or location data.
 * Replace the body with your preferred database or analytics writer later.
 */
export async function recordOutboundClick(
  event: OutboundClickEvent,
): Promise<void> {
  if (process.env.NODE_ENV === "development") {
    console.info("[outbound-click]", event);
  }
}
