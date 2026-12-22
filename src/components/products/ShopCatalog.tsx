"use client";

import { useState } from "react";
import { PRODUCT_CATEGORIES } from "@/lib/site";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types";

type FilterValue = (typeof PRODUCT_CATEGORIES)[number];

interface ShopCatalogProps {
  products: Product[];
}

export function ShopCatalog({ products }: ShopCatalogProps) {
  const [selected, setSelected] = useState<FilterValue>("All");

  const filteredProducts =
    selected === "All"
      ? products
      : products.filter((product) => product.category === selected);

  return (
    <div className="flex flex-col gap-6">
      <div
        role="group"
        aria-label="Filter products by category"
        className="flex flex-wrap gap-2"
      >
        {PRODUCT_CATEGORIES.map((category) => {
          const isActive = selected === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              aria-pressed={isActive}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                isActive
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-surface text-foreground hover:border-foreground/30"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredProducts.length === 0 ? (
        <p className="rounded-xl border border-border bg-surface px-5 py-8 text-sm text-muted">
          There are no products in this category yet.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} showVideoLink />
          ))}
        </div>
      )}
    </div>
  );
}
