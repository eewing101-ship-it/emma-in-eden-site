import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const linkClass =
    "eie-link flex min-h-[78px] items-center whitespace-nowrap text-[24px] text-dark-green md:min-h-[clamp(64px,10vh,120px)] md:text-[clamp(22px,2vw,34px)]";

  return (
    <main className="relative flex min-h-screen w-full flex-col justify-between overflow-x-clip px-5 pb-8 pt-[14px] md:px-[3.5vw] md:pb-[2.5vh] md:pt-[2.5vh]">
      {/* Mobile top-left logo */}
      <div className="mb-4 md:hidden">
        <BrandLogo />
      </div>

      {/* Main row: exact original mobile stack / desktop Option 2 layout */}
      <div className="flex flex-col md:flex-1 md:flex-row md:items-center md:justify-between md:gap-[4vw]">
        <div className="md:flex md:items-center">
          <h1>
            <Link
              href="/videos"
              className="eie-link heading-display inline-block w-fit text-[clamp(108px,25.8vw,330px)] text-pomegranate md:text-[clamp(96px,min(23vw,43vh),480px)]"
            >
              <span className="shop-my-stacked">
                <span>Shop</span>
                <span className="my-word">my</span>
              </span>
              <span className="block">videos</span>
            </Link>
          </h1>
        </div>

        {/* Desktop Option 2: logo pulled down right above the menu as one unit */}
        <div className="mt-8 flex flex-col md:mt-0 md:w-[clamp(200px,19vw,340px)] md:shrink-0">
          <div className="mb-8 hidden md:block">
            <BrandLogo className="md:w-[clamp(150px,13.5vw,250px)]" />
          </div>

          <nav
            aria-label="Links"
            className="menu-line flex flex-col pl-[26px] md:pl-[30px]"
            style={{ "--line-inset": "26px" } as React.CSSProperties}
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
      </div>

      {/* Bottom row: mobile (disclosure left, marker right) / desktop (marker left, disclosure right) */}
      <footer className="mt-10 flex items-center justify-between gap-4 md:mt-4 md:flex-row-reverse">
        <Link
          href="/disclosure"
          className="eie-link inline-flex min-h-[44px] items-center text-[12px] text-pomegranate md:text-[clamp(12px,0.9vw,15px)]"
        >
          Affiliate disclosure
        </Link>

        <Image
          src="/logo-full-name.svg"
          alt="Emma in Eden"
          width={140}
          height={16}
          className="h-[14px] w-auto md:h-[clamp(13px,1.1vw,18px)]"
        />
      </footer>
    </main>
  );
}
