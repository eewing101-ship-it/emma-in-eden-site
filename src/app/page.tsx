import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const linkClass =
    "eie-link flex min-h-[72px] items-center whitespace-nowrap text-[24px] text-dark-green md:min-h-[clamp(60px,9.5vh,112px)] md:text-[clamp(20px,1.8vw,32px)]";

  return (
    <main className="relative flex min-h-[100dvh] w-full flex-col overflow-x-clip px-6 pb-16 pt-5 md:grid md:grid-cols-[max-content_1fr] md:grid-rows-[1fr_auto] md:gap-x-[2.5vw] md:gap-y-0 md:px-[2.8vw] md:pb-[7vh] md:pt-[2vh]">
      {/* Mobile top-left logo */}
      <div className="mb-4 md:hidden">
        <BrandLogo />
      </div>

      {/* Left: massive poster-scale hero heading */}
      <div className="mt-10 flex items-center md:col-start-1 md:row-start-1 md:mt-0">
        <h1>
          <Link
            href="/videos"
            className="eie-link heading-display inline-block w-fit text-[clamp(96px,min(21vw,39vh),440px)] text-pomegranate md:text-[clamp(180px,min(26.5vw,52vh),620px)]"
          >
            <span className="shop-my-stacked">
              <span>Shop</span>
              <span className="my-word">my</span>
            </span>
            <span className="block">videos</span>
          </Link>
        </h1>
      </div>

      {/* Right column: logo + menu grouped together */}
      <div className="mt-24 flex flex-col md:col-start-2 md:row-start-1 md:mt-0 md:w-[clamp(185px,15.5vw,280px)] md:self-center md:justify-self-end">
        <div className="hidden md:mb-6 md:block">
          <BrandLogo className="md:w-[clamp(135px,12vw,220px)]" />
        </div>

        <nav
          aria-label="Links"
          className="menu-line flex flex-col pl-[26px] md:pl-[26px]"
          style={{ "--line-inset": "22px" } as React.CSSProperties}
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

      {/* Mobile bottom stack: emma in eden above affiliate disclosure */}
      <footer className="mt-32 flex flex-col items-center gap-3 md:contents">
        {/* Desktop: bottom-left cell, centered directly under shop my videos */}
        <div className="flex items-end justify-center md:col-start-1 md:row-start-2 md:self-end md:justify-self-center">
          <Image
            src="/logo-full-name.svg"
            alt="Emma in Eden"
            width={320}
            height={36}
            className="pointer-events-none h-[18px] w-auto md:h-[clamp(24px,2.2vw,38px)]"
          />
        </div>

        {/* Desktop: bottom-right cell, centered under menu, exact same writing baseline */}
        <div className="flex items-end justify-center md:col-start-2 md:row-start-2 md:w-[clamp(185px,15.5vw,280px)] md:self-end md:justify-self-end">
          <Link
            href="/disclosure"
            className="eie-link inline-flex min-h-[44px] items-center whitespace-nowrap text-[12px] text-pomegranate md:min-h-0 md:translate-y-[2px] md:pb-0 md:leading-none md:text-[clamp(11px,0.8vw,14px)]"
          >
            Affiliate disclosure
          </Link>
        </div>
      </footer>
    </main>
  );
}
