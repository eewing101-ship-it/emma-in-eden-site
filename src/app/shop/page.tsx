import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { Container } from "@/components/ui/Container";
import { ShopCatalog } from "@/components/products/ShopCatalog";
import { getAllProducts } from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop all",
};

export default function ShopPage() {
  const products = getAllProducts();

  return (
    <section className="py-12 sm:py-16">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <BackLink href="/" label="Back to links" />
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Shop all
          </h1>
          <p className="text-sm text-muted">{siteConfig.affiliateNote}</p>
        </div>

        <ShopCatalog products={products} />
      </Container>
    </section>
  );
}
