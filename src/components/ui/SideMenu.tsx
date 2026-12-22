import Link from "next/link";
import { siteConfig } from "@/lib/site";

export type ActiveRoute = "home" | "videos" | "video" | "shop" | "disclosure";

interface SideMenuProps {
  active: ActiveRoute;
  variant: "desktop" | "mobile";
}

export function SideMenu({ active, variant }: SideMenuProps) {
  const emailHref = siteConfig.email ? `mailto:${siteConfig.email}` : "";

  const renderExternalOrSlot = (
    label: string,
    href: string,
    className: string,
    isEmail = false,
  ) => {
    if (!href) {
      return (
        <span
          aria-disabled="true"
          className={`${className} cursor-default opacity-60`}
        >
          {label}
        </span>
      );
    }

    if (isEmail) {
      return (
        <a href={href} className={className}>
          {label}
        </a>
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {label}
      </a>
    );
  };

  if (variant === "mobile") {
    const mobileClass =
      "eie-link flex min-h-[44px] items-center whitespace-nowrap text-[15.5px] text-dark-green";

    return (
      <nav
        aria-label="Site navigation"
        className="mt-10 flex items-center justify-between border-t-2 border-light-green pt-2 md:hidden"
      >
        {active === "videos" ? (
          <>
            <Link href="/shop" className={mobileClass}>
              Shop all
            </Link>
            {renderExternalOrSlot("TikTok", siteConfig.tiktokUrl, mobileClass)}
            {renderExternalOrSlot(
              "Instagram",
              siteConfig.instagramUrl,
              mobileClass,
            )}
          </>
        ) : active === "video" ? (
          <>
            <Link href="/videos" className={mobileClass}>
              Shop videos
            </Link>
            <Link href="/shop" className={mobileClass}>
              Shop all
            </Link>
            {renderExternalOrSlot("TikTok", siteConfig.tiktokUrl, mobileClass)}
          </>
        ) : (
          <>
            <Link href="/videos" className={mobileClass}>
              Shop videos
            </Link>
            {renderExternalOrSlot("TikTok", siteConfig.tiktokUrl, mobileClass)}
            {renderExternalOrSlot(
              "Instagram",
              siteConfig.instagramUrl,
              mobileClass,
            )}
          </>
        )}
      </nav>
    );
  }

  const desktopItemClass = (isCurrent: boolean) =>
    `eie-link flex min-h-[62px] items-center whitespace-nowrap text-[20px] ${
      isCurrent ? "font-medium text-pomegranate" : "text-dark-green"
    }`;

  return (
    <nav
      aria-label="Site navigation"
      className="menu-line flex flex-col pl-6"
      style={{ "--line-inset": "16px" } as React.CSSProperties}
    >
      <Link
        href="/videos"
        aria-current={active === "videos" ? "page" : undefined}
        className={desktopItemClass(active === "videos")}
      >
        Shop videos
      </Link>
      <Link
        href="/shop"
        aria-current={active === "shop" ? "page" : undefined}
        className={desktopItemClass(active === "shop")}
      >
        Shop all
      </Link>
      {renderExternalOrSlot(
        "TikTok",
        siteConfig.tiktokUrl,
        desktopItemClass(false),
      )}
      {renderExternalOrSlot(
        "Instagram",
        siteConfig.instagramUrl,
        desktopItemClass(false),
      )}
      {renderExternalOrSlot(
        "Email me",
        emailHref,
        desktopItemClass(false),
        true,
      )}
    </nav>
  );
}
