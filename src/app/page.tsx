import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const linkClass =
    "eie-link flex min-h-[72px] items-center whitespace-nowrap text-[24px] text-dark-green md:min-h-[clamp(68px,11vh,132px)] md:text-[clamp(22px,2vw,34px)]";

  return (
    <main className="relative flex min-h-screen w-full flex-col overflow-x-clip px-6 pb-8 pt-5 md:flex-row md:items-stretch md:justify-between md:gap-[4vw] md:px-[3.5vw] md:py-[3.5vh]">
      {/* Mobile top-left logo */}
      <div className="mb-4 md:hidden">
        <BrandLogo />
      </div>

      {/* Left: giant pomegranate heading link scaling to both width and height */}
      <div className="flex flex-1 items-center md:pb-[4vh]">
        <h1>
          <Link
            href="/videos"
            className="eie-link heading-display inline-block w-fit text-[clamp(96px,min(21vw,39vh),440px)] text-pomegranate md:text-[clamp(140px,min(24.5vw,45vh),520px)]"
          >
            <span className="shop-my-stacked">
              <span>Shop</span>
              <span className="my-word">my</span>
            </span>
            <span className="block">videos</span>
          </Link>
        </h1>
      </div>

      {/* Right column: logo + menu grouped together on desktop, disclosure pinned bottom */}
      <div className="mt-8 flex flex-col md:mt-0 md:w-[clamp(200px,19vw,340px)] md:shrink-0">
        <div className="flex flex-col md:my-auto md:pb-[4vh]">
          <div className="hidden md:mb-8 md:block">
            <BrandLogo className="md:w-[clamp(150px,14vw,260px)]" />
          </div>

          <nav
            aria-label="Links"
            className="menu-line flex flex-col pl-[26px] md:pl-[30px]"
            style={{ "--line-inset": "24px" } as React.CSSProperties}
          >
          <Link href="/shop" className={`${linkClass} font-medium`}>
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
              className={`${linkClass} cursor-default opacity-60`}
            >
              Instagram
            </span>
          )}
          <Link href="/contact" className={linkClass}>
            Email me
          </Link>
        </nav>

        </div>

        <div className="mt-10 md:mt-0">
          <Link
            href="/disclosure"
            className="eie-link inline-flex min-h-[44px] items-center text-[12px] text-pomegranate md:text-[clamp(12px,0.9vw,15px)]"
          >
            Affiliate disclosure
          </Link>
        </div>
      </div>
    </main>
  );
}
