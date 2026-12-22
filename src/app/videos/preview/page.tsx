import type { Metadata } from "next";
import { AffiliateLine } from "@/components/ui/AffiliateLine";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SideMenu } from "@/components/ui/SideMenu";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Video preview",
  robots: {
    index: false,
    follow: false,
  },
};

const PREVIEW_ITEMS = [
  { label: "Product one", offset: "md:mt-0" },
  { label: "Product two", offset: "md:-mt-12" },
  { label: "Product three", offset: "md:mt-4" },
] as const;

export default function VideoPreviewPage() {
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
            Video title
          </h1>

          <p className="mt-4 max-w-[440px] md:ml-1 md:mt-5">
            {siteConfig.videoDetailIntro.split(". ").map((part, i, arr) => (
              <span key={i} className="block">
                {part}
                {i < arr.length - 1 ? "." : ""}
              </span>
            ))}
          </p>

          <div className="relative mx-auto mt-8 flex min-h-[392px] max-w-[580px] flex-wrap items-center justify-center gap-6 px-4 py-10 md:mt-10 md:min-h-[580px] md:gap-10">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-light-green md:w-[560px]"
            />

            {PREVIEW_ITEMS.map((item) => (
              <div
                key={item.label}
                className={`relative z-10 w-[132px] text-center md:w-[190px] ${item.offset}`}
              >
                <div className="mx-auto aspect-square w-full rounded-full bg-white/80 shadow-[0_18px_24px_rgba(17,47,44,0.16)]" />
                <span className="mt-3.5 block leading-[1.35] text-dark-green">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <AffiliateLine className="mt-10 md:mx-auto md:max-w-[720px] md:text-center" />
        </div>

        <aside className="hidden md:flex md:w-[200px] md:shrink-0 md:flex-col md:pt-2">
          <div className="mb-[124px]">
            <BrandLogo />
          </div>
          <SideMenu active="video" variant="desktop" />
        </aside>
      </div>

      <SideMenu active="video" variant="mobile" />
    </main>
  );
}
