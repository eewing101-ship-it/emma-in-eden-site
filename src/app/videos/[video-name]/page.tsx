import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackLink } from "@/components/ui/BackLink";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/products/ProductCard";
import { getProductsByVideo, getVideoBySlug, getVideos } from "@/lib/catalog";
import { siteConfig } from "@/lib/site";

interface VideoPageProps {
  params: Promise<{ "video-name": string }>;
}

export function generateStaticParams() {
  const videoParams = getVideos().map((video) => ({
    "video-name": video.slug,
  }));

  if (videoParams.length === 0) {
    return [{ "video-name": "_empty" }];
  }

  return videoParams;
}

export async function generateMetadata({
  params,
}: VideoPageProps): Promise<Metadata> {
  const { "video-name": slug } = await params;
  const video = getVideoBySlug(slug);

  if (!video) {
    return {
      title: "Page not found",
    };
  }

  return {
    title: video.title,
  };
}

export default async function VideoDetailPage({ params }: VideoPageProps) {
  const { "video-name": slug } = await params;
  const video = getVideoBySlug(slug);

  if (!video) {
    notFound();
  }

  const products = getProductsByVideo(video.slug);

  return (
    <section className="py-12 sm:py-16">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <BackLink href="/videos" label="All videos" />

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-border/40">
            <Image
              src={video.screenshotSrc}
              alt={video.screenshotAlt}
              fill
              sizes="(max-width: 672px) 100vw, 624px"
              className="object-cover"
              priority
            />
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            {video.title}
          </h1>
          <p className="text-sm text-muted">{siteConfig.affiliateNote}</p>
        </div>

        <div className="flex flex-col gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="pt-2">
          <Link
            href="/shop"
            className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted"
          >
            Shop all products
          </Link>
        </div>
      </Container>
    </section>
  );
}
