import Image from "next/image";
import type { Product } from "@/types";

type CircleColor = "light-green" | "pomegranate" | "teal";

interface ProductPickProps {
  product: Product;
  circleColor?: CircleColor;
  className?: string;
}

const CIRCLE_BG: Record<CircleColor, string> = {
  "light-green": "bg-light-green",
  pomegranate: "bg-pomegranate",
  teal: "bg-teal",
};

export function ProductPick({
  product,
  circleColor,
  className = "",
}: ProductPickProps) {
  const isAvailable = product.available !== false;
  const scale = product.imageScale ?? 0.85;
  const widthPct = `${Math.round(scale * 100)}%`;

  const innerContent = (
    <>
      <div className="relative flex aspect-square w-full items-center justify-center">
        {circleColor && (
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-full ${CIRCLE_BG[circleColor]}`}
          />
        )}
        {product.imageSrc ? (
          <div
            className="product-pick-img relative"
            style={{ width: widthPct }}
          >
            <Image
              src={product.imageSrc}
              alt=""
              width={320}
              height={320}
              className="block h-auto w-full object-contain"
            />
          </div>
        ) : (
          <span
            aria-hidden="true"
            className={`relative text-xs ${
              circleColor === "pomegranate" || circleColor === "teal"
                ? "text-white"
                : "text-dark-green"
            }`}
          >
            {product.name}
          </span>
        )}
      </div>

      <span className="mt-3.5 block leading-[1.35]">{product.name}</span>

      {product.freeFromBrand && (
        <span className="mt-1 block text-[12px] leading-[1.4] text-dark-green/80">
          {product.freeFromBrand} sent me this product for free.
        </span>
      )}

      {product.paidByBrand && (
        <span className="mt-1 block text-[12px] leading-[1.4] text-dark-green/80">
          This is a paid partnership with {product.paidByBrand}.
        </span>
      )}

      {!isAvailable && (
        <span className="mt-1 block text-[12px] leading-[1.4] text-dark-green/80">
          This product is no longer available.
        </span>
      )}
    </>
  );

  if (!isAvailable) {
    return (
      <div className={`product-pick block text-center ${className}`.trim()}>
        {innerContent}
      </div>
    );
  }

  return (
    <a
      href={`/api/go/${encodeURIComponent(product.id)}`}
      target="_blank"
      rel="noopener noreferrer sponsored nofollow"
      className={`eie-link product-pick block min-h-[44px] text-center ${className}`.trim()}
    >
      {innerContent}
    </a>
  );
}
