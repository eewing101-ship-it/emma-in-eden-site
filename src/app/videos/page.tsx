import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BackLink } from "@/components/ui/BackLink";
import { Container } from "@/components/ui/Container";
import { getVideos } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop by video",
};

export default function VideosPage() {
  const videos = getVideos();

  return (
    <section className="py-12 sm:py-16">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <BackLink href="/" label="Back to links" />
          <div className="flex flex-col gap-1.5">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Shop by video
            </h1>
            <p className="text-sm text-muted">
              Tap a video to see the products in it.
            </p>
          </div>
        </div>

        {videos.length === 0 ? (
          <p className="rounded-xl border border-border bg-surface px-5 py-8 text-sm text-muted">
            There are no videos here yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {videos.map((video) => (
              <Link
                key={video.slug}
                href={`/videos/${video.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-foreground/30"
              >
                <div className="relative aspect-[3/4] w-full bg-border/40">
                  <Image
                    src={video.screenshotSrc}
                    alt={video.screenshotAlt}
                    fill
                    sizes="(max-width: 640px) 50vw, 220px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium leading-snug text-foreground">
                    {video.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
