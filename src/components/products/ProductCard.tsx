import Link from "next/link";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  showVideoLink?: boolean;
}

export function ProductCard({
  product,
  showVideoLink = false,
}: ProductCardProps) {
  const isAvailable = product.available !== false;
  const retailerLabel = product.retailerLabel ?? "Shop on Amazon";

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          {product.name}
        </h2>
        <p className="text-sm leading-relaxed text-muted">
          {product.description}
        </p>
      </div>

      {product.freeFromBrand && (
        <p className="text-xs text-muted">
          {product.freeFromBrand} sent me this product for free.
        </p>
      )}

      {product.paidByBrand && (
        <p className="text-xs text-muted">
          This is a paid partnership with {product.paidByBrand}.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        {isAvailable ? (
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            {retailerLabel}
          </a>
        ) : (
          <p className="text-sm text-muted">
            This product is no longer available.
          </p>
        )}

        {showVideoLink && (
          <Link
            href={`/videos/${product.videoSlug}`}
            className="text-xs text-muted underline underline-offset-4 transition-colors hover:text-foreground"
          >
            See it in the video
          </Link>
        )}
      </div>
    </article>
  );
}
