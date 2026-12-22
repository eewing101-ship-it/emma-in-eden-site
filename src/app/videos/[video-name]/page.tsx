import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AffiliateLine } from "@/components/ui/AffiliateLine";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ProductPick } from "@/components/ui/ProductPick";
import { SideMenu } from "@/components/ui/SideMenu";
import {
  findVideoBySlug,
  findVideoWithProducts,
  listVideos,
} from "@/lib/repositories/catalog-repository";
import { siteConfig } from "@/lib/site";

const CIRCLE_SEQUENCE = ["light-green", "pomegranate", "teal"] as const;

interface VideoPageProps {
  params: Promise<{ "video-name": string }>;
}

export async function generateStaticParams() {
  const videos = await listVideos();
  if (videos.length === 0) {
    return [{ "video-name": "_empty" }];
  }

  return videos.map((video) => ({
    "video-name": video.slug,
  }));
}

export async function generateMetadata({
  params,
}: VideoPageProps): Promise<Metadata> {
  const { "video-name": slug } = await params;
  const video = await findVideoBySlug(slug);

  if (!video) {
    return {
      title: "Page not found",
    };
  }

  return {
    title: video.title,
    description: `Products featured in ${video.title}.`,
    openGraph: {
      title: `${video.title} | Emma in Eden`,
      description: `Products featured in ${video.title}.`,
      url: `/videos/${video.slug}`,
    },
  };
}

export default async function VideoDetailPage({ params }: VideoPageProps) {
  const { "video-name": slug } = await params;
  const video = await findVideoWithProducts(slug);

  if (!video) {
    notFound();
  }

  const useShopAllLayout = video.products.length > 4;

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1680px] overflow-x-clip px-6 pb-10 pt-6 md:px-[3.5vw] md:pb-16 md:pt-10">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-12">
        <div className="min-w-0 flex-1">
          <div className="mb-3 md:hidden">
            <BrandLogo />
          </div>

          <h1
            className="heading-display max-w-[880px] break-words text-pomegranate"
            style={{
              fontSize: "clamp(64px, 11.7vw, 150px)",
            }}
          >
            {video.title}
          </h1>

          <p className="mt-4 max-w-[440px] md:ml-1 md:mt-5">
            {siteConfig.videoDetailIntro.split(". ").map((part, i, arr) => (
              <span key={i} className="block">
                {part}
                {i < arr.length - 1 ? "." : ""}
              </span>
            ))}
          </p>

          {video.products.length === 0 ? (
            <p className="mt-10 md:ml-2.5">
              There are no products listed for this video yet.
            </p>
          ) : useShopAllLayout ? (
            /* >4 products: use the shop all layout with cycling circles */
            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:ml-2.5 md:grid-cols-3 md:gap-x-12 md:gap-y-14">
              {video.products.map((product, index) => {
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
          ) : (
            /* 1-4 products: loosely arranged on one large light green circle */
            <div className="relative mx-auto mt-8 flex min-h-[392px] max-w-[580px] flex-wrap items-center justify-center gap-6 px-4 py-10 md:mt-10 md:min-h-[580px] md:gap-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[392px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-light-green md:w-[580px]"
              />
              {video.products.map((product, index) => (
                <ProductPick
                  key={product.id}
                  product={product}
                  className={`relative z-10 w-[140px] md:w-[210px] ${
                    index === 1 ? "md:-mt-12" : ""
                  }`.trim()}
                />
              ))}
            </div>
          )}

          <AffiliateLine className="mt-10 md:mx-auto md:max-w-[720px] md:text-center" />
        </div>

        {/* Desktop right column: logo + vertical menu */}
        <aside className="hidden md:flex md:w-[200px] md:shrink-0 md:flex-col md:pt-2">
          <div className="mb-[124px]">
            <BrandLogo />
          </div>
          <SideMenu active="video" variant="desktop" />
        </aside>
      </div>

      {/* Mobile bottom nav */}
      <SideMenu active="video" variant="mobile" />
    </main>
  );
}
