import type { Metadata } from "next";
import { BackLink } from "@/components/ui/BackLink";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
};

export default function DisclosurePage() {
  return (
    <section className="py-12 sm:py-16">
      <Container className="flex flex-col gap-6">
        <BackLink href="/" label="Back to links" />
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Affiliate disclosure
        </h1>
        <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted">
          <p>
            The product links on this site are affiliate links, which means the
            store may pay me a commission if you buy something through one of
            them. This doesn&apos;t change the price you pay.
          </p>
          <p>As an Amazon Associate I earn from qualifying purchases.</p>
          <p>
            Your purchase is made directly with the store, so they&apos;re the
            ones to contact about orders, shipping and returns.
          </p>
          <p>
            If a brand has sent me a product for free or paid me to feature it,
            I&apos;ll always say so beside the product.
          </p>
        </div>
      </Container>
    </section>
  );
}
