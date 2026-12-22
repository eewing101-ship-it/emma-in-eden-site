import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const linkClass =
    "eie-link flex min-h-[72px] items-center whitespace-nowrap text-[24px] text-dark-green md:min-h-[clamp(60px,9.5vh,112px)] md:text-[clamp(20px,1.8vw,32px)]";

  return (
    <main className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip px-6 pb-8 pt-5 md:flex-row md:items-stretch md:justify-between md:gap-[2.5vw] md:px-[2.8vw] md:py-[2vh]">
      {/* Mobile top-left logo */}
      <div className="mb-4 md:hidden">
        <BrandLogo />
      </div>

      {/* Left: massive poster-scale hero heading filling desktop width & height */}
      <div className="flex items-center md:flex-1 md:pb-[3vh]">
        <div className="flex w-fit flex-col items-center">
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

          {/* Desktop-only emma in eden wordmark centered under shop my videos */}
          <Image
            src="/logo-full-name.svg"
            alt="Emma in Eden"
            width={320}
            height={36}
            className="pointer-events-none hidden h-[clamp(24px,2.2vw,38px)] w-auto md:relative md:top-6 md:mt-4 md:block"
          />
        </div>
      </div>

      {/* Right column: logo + menu grouped together, disclosure pinned bottom */}
      <div className="mt-8 flex flex-1 flex-col justify-between md:mt-0 md:w-[clamp(185px,15.5vw,280px)] md:flex-none md:shrink-0">
        <div className="flex flex-col md:my-auto">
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

        <div className="mt-16 flex flex-col items-center gap-3 md:mt-0">
          <Image
            src="/logo-full-name.svg"
            alt="Emma in Eden"
            width={180}
            height={20}
            className="pointer-events-none h-[18px] w-auto md:hidden"
          />
          <Link
            href="/disclosure"
            className="eie-link inline-flex min-h-[44px] items-center text-[12px] text-pomegranate md:min-h-0 md:py-1 md:text-[clamp(11px,0.8vw,14px)]"
          >
            Affiliate disclosure
          </Link>
        </div>
      </div>

    </main>
  );
}
