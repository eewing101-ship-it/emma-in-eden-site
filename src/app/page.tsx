import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  const emailHref = siteConfig.email ? `mailto:${siteConfig.email}` : "";

  const linkClass =
    "eie-link flex min-h-[78px] items-center whitespace-nowrap text-[24px] text-dark-green md:min-h-[116px] md:text-[28px]";

  return (
    <main className="relative mx-auto min-h-screen w-full max-w-[1280px] overflow-x-clip px-5 pb-8 pt-[14px] md:px-[26px] md:pb-7 md:pt-7">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-8">
        {/* Mobile top-left logo */}
        <div className="mb-4 md:hidden">
          <BrandLogo />
        </div>

        {/* Giant pomegranate heading link: shop my videos */}
        <div className="md:pt-[50px]">
          <h1>
            <Link
              href="/videos"
              className="eie-link heading-display inline-block w-fit text-pomegranate"
              style={{
                fontSize: "clamp(108px, 25.8vw, 330px)",
              }}
            >
              <span className="shop-my-stacked">
                <span>Shop</span>
                <span className="my-word">my</span>
              </span>
              <span className="block">videos</span>
            </Link>
          </h1>
        </div>

        {/* Desktop right column: logo + vertical menu aligned on left edge */}
        <div className="mt-8 flex flex-col md:mt-0 md:w-[240px] md:shrink-0">
          <div className="hidden md:mb-[32px] md:block">
            <BrandLogo />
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
            {emailHref ? (
              <a href={emailHref} className={linkClass}>
                Email me
              </a>
            ) : (
              <span
                aria-disabled="true"
                className={`${linkClass} cursor-default opacity-60`}
              >
                Email me
              </span>
            )}
          </nav>

          <div className="mt-10 md:mt-16">
            <Link
              href="/disclosure"
              className="eie-link inline-flex min-h-[44px] items-center text-[12px] text-pomegranate"
            >
              Affiliate disclosure
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
