import type { Metadata } from "next";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SideMenu } from "@/components/ui/SideMenu";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description:
    "How affiliate links, free products, and paid partnerships work on Emma in Eden.",
  openGraph: {
    title: "Affiliate disclosure | Emma in Eden",
    description:
      "How affiliate links, free products, and paid partnerships work on Emma in Eden.",
    url: "/disclosure",
  },
};

export default function DisclosurePage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1280px] overflow-x-clip px-5 pb-6 pt-[14px] md:px-[30px] md:pb-12 md:pt-[14px]">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-8">
        <div className="min-w-0 flex-1">
          <div className="mb-3 md:hidden">
            <BrandLogo />
          </div>

          <h1
            className="heading-display text-pomegranate"
            style={{
              fontSize: "clamp(58px, 9.5vw, 122px)",
            }}
          >
            Affiliate
            <br />
            disclosure
          </h1>

          <div className="mt-8 flex max-w-[600px] flex-col gap-5 md:ml-2.5">
            <p>
              The product links on this site are affiliate links, which means
              the store may pay me a commission if you buy something through one
              of them. This doesn&apos;t change the price you pay.
            </p>
            <p className="normal-case">
              As an Amazon Associate I earn from qualifying purchases.
            </p>
            <p>
              Your purchase is made directly with the store, so they&apos;re the
              ones to contact about orders, shipping and returns.
            </p>
            <p>
              If a brand has sent me a product for free or paid me to feature
              it, I&apos;ll always say so beside the product.
            </p>
          </div>
        </div>

        <aside className="hidden md:flex md:w-[200px] md:shrink-0 md:flex-col md:pt-[14px]">
          <div className="mb-[190px]">
            <BrandLogo />
          </div>
          <SideMenu active="disclosure" variant="desktop" />
        </aside>
      </div>

      <SideMenu active="disclosure" variant="mobile" />
    </main>
  );
}
