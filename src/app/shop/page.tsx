import type { Metadata } from "next";
import { AffiliateLine } from "@/components/ui/AffiliateLine";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ProductPick } from "@/components/ui/ProductPick";
import { SideMenu } from "@/components/ui/SideMenu";
import { listProducts } from "@/lib/repositories/catalog-repository";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop all",
  description: "Browse every product featured in my videos.",
  openGraph: {
    title: "Shop all | Emma in Eden",
    description: "Browse every product featured in my videos.",
    url: "/shop",
  },
};

const CIRCLE_SEQUENCE = ["light-green", "pomegranate", "teal"] as const;

const PLACEHOLDER_PICKS = [
  { circle: "bg-light-green" },
  { circle: "bg-light-green/20" },
  { circle: "bg-pomegranate" },
  { circle: "bg-pomegranate/15" },
  { circle: "bg-teal" },
  { circle: "bg-teal/15" },
] as const;

export default async function ShopPage() {
  const products = await listProducts();

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1680px] overflow-x-clip px-6 pb-10 pt-6 md:px-[3.5vw] md:pb-16 md:pt-10">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="min-w-0 flex-1">
          <div className="mb-3 md:hidden">
            <BrandLogo />
          </div>

          <h1
            className="heading-display text-pomegranate"
            style={{
              fontSize: "clamp(88px, 12.8vw, 164px)",
            }}
          >
            <span className="md:hidden">
              Shop
              <br />
              all
            </span>
            <span className="hidden whitespace-nowrap md:inline">Shop all</span>
          </h1>

          <p className="mt-4 md:ml-2.5 md:mt-5">{siteConfig.shopAllIntro}</p>

          {products.length === 0 ? (
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:ml-2.5 md:grid-cols-3 md:gap-x-12 md:gap-y-14">
              {PLACEHOLDER_PICKS.map((item, index) => {
                const staggerClass =
                  index % 2 === 1 ? "mt-6 md:mt-9" : "mt-0";

                return (
                  <div
                    key={index}
                    className={`block text-center ${staggerClass}`}
                  >
                    <div
                      className={`relative aspect-square w-full rounded-full ${item.circle}`}
                    />
                    <span className="mt-3.5 block leading-[1.35] text-dark-green/60">
                      Coming soon
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:ml-2.5 md:grid-cols-3 md:gap-x-12 md:gap-y-14">
              {products.map((product, index) => {
                const circleColor =
                  index % 2 === 0
                    ? CIRCLE_SEQUENCE[
                        Math.floor(index / 2) % CIRCLE_SEQUENCE.length
                      ]
                    : undefined;
                const staggerClass =
                  index % 2 === 1 ? "mt-6 md:mt-9" : "mt-0";

                return (
                  <ProductPick
                    key={product.id}
                    product={product}
                    circleColor={circleColor}
                    className={staggerClass}
                  />
                );
              })}
            </div>
          )}

          <AffiliateLine className="mt-12 md:ml-2.5" />
        </div>

        {/* Desktop right column: logo + vertical menu */}
        <aside className="hidden md:flex md:w-[200px] md:shrink-0 md:flex-col md:pt-2">
          <div className="mb-[124px]">
            <BrandLogo />
          </div>
          <SideMenu active="shop" variant="desktop" />
        </aside>
      </div>

      {/* Mobile bottom nav */}
      <SideMenu active="shop" variant="mobile" />
    </main>
  );
}
