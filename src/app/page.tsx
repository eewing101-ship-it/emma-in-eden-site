import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const emailHref = siteConfig.email ? `mailto:${siteConfig.email}` : "";
  const linkClass =
    "flex h-12 w-full items-center justify-center rounded-xl border border-border bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:border-foreground/30";

  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-md">
        <div className="flex flex-col items-center gap-4 text-center">
          {siteConfig.profilePhotoSrc ? (
            <Image
              src={siteConfig.profilePhotoSrc}
              alt={siteConfig.name}
              width={88}
              height={88}
              className="h-22 w-22 rounded-full border border-border object-cover"
              priority
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-22 w-22 items-center justify-center rounded-full border border-border bg-surface text-lg font-medium text-muted"
            >
              EE
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              {siteConfig.name}
            </h1>
            <p className="text-sm text-muted">{siteConfig.tagline}</p>
          </div>
        </div>

        <nav aria-label="Links" className="mt-8 flex flex-col gap-3">
          <Link
            href="/videos"
            className="flex h-12 w-full items-center justify-center rounded-xl bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
          >
            Shop by video
          </Link>

          <Link href="/shop" className={linkClass}>
            Shop all
          </Link>

          <a
            href={siteConfig.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            TikTok
          </a>

          {siteConfig.instagramUrl ? (
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Instagram
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="flex h-12 w-full items-center justify-center rounded-xl border border-border bg-surface/60 px-5 text-sm font-medium text-muted"
            >
              Instagram
            </span>
          )}

          {emailHref ? (
            <a href={emailHref} className={linkClass}>
              Email me
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="flex h-12 w-full items-center justify-center rounded-xl border border-border bg-surface/60 px-5 text-sm font-medium text-muted"
            >
              Email me
            </span>
          )}
        </nav>
      </Container>
    </section>
  );
}
