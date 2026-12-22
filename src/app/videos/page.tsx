import type { Metadata } from "next";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SideMenu } from "@/components/ui/SideMenu";
import { VideoCover } from "@/components/ui/VideoCover";
import { listVideos } from "@/lib/repositories/catalog-repository";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop videos",
  description: "Tap a video to see every product featured in it.",
  openGraph: {
    title: "Shop videos | Emma in Eden",
    description: "Tap a video to see every product featured in it.",
    url: "/videos",
  },
};

const DESKTOP_STAGGER = ["md:mt-12", "md:mt-0", "md:mt-20", "md:mt-8"];

const PLACEHOLDER_COVERS = [
  { color: "bg-teal", tall: true, isNew: true, label: "Coming soon" },
  { color: "bg-pomegranate", tall: false, isNew: false, label: "Coming soon" },
  { color: "bg-dark-green", tall: true, isNew: false, label: "Coming soon" },
  { color: "bg-light-green", tall: false, isNew: false, label: "Coming soon" },
] as const;

export default async function VideosPage() {
  const videos = await listVideos();

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1280px] overflow-x-clip px-5 pb-6 pt-[14px] md:px-[30px] md:pb-14 md:pt-[14px]">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-8">
        {/* Main content column */}
        <div className="min-w-0 flex-1">
          <div className="mb-3 md:hidden">
            <BrandLogo />
          </div>

          {/* Heading: one line desktop, two lines phone */}
          <h1
            className="heading-display text-teal"
            style={{
              fontSize: "clamp(88px, 13.75vw, 176px)",
            }}
          >
            {/* Mobile stacked */}
            <span className="md:hidden">
              <span className="shop-my-stacked">
                <span>Shop</span>
                <span className="my-word">my</span>
              </span>
              <span className="block">videos</span>
            </span>
            {/* Desktop inline */}
            <span className="hidden whitespace-nowrap md:inline">
              Shop<span className="shop-my-inline">my</span>videos
            </span>
          </h1>

          <p className="mt-4 md:ml-2.5 md:mt-5">{siteConfig.videosIntro}</p>

          {videos.length === 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-x-[14px] gap-y-8 md:ml-2.5 md:mt-10 md:grid-cols-4 md:gap-x-6">
              {PLACEHOLDER_COVERS.map((item, index) => {
                const mobileOffset = index % 2 === 1 ? "mt-8" : "mt-0";
                const desktopOffset =
                  DESKTOP_STAGGER[index % DESKTOP_STAGGER.length];

                return (
                  <div
                    key={index}
                    className={`block ${mobileOffset} ${desktopOffset}`}
                  >
                    <div
                      className={`video-cover-frame relative w-full ${item.color} ${
                        item.tall
                          ? "aspect-[168/280] md:aspect-[222/430]"
                          : "aspect-[168/250] md:aspect-[222/394]"
                      }`}
                    >
                      {item.isNew && (
                        <span className="absolute left-[14px] top-[14px] rounded-full bg-white px-[0.8em] pb-[0.6em] pt-[0.5em] text-[0.9em] font-medium leading-none text-pomegranate">
                          New
                        </span>
                      )}
                    </div>
                    <span className="mt-3 block leading-[1.35] text-dark-green/60">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-x-[14px] gap-y-8 md:ml-2.5 md:mt-10 md:grid-cols-4 md:gap-x-6">
              {videos.map((video, index) => {
                const isNew = index === 0;
                const tall = index % 2 === 0;
                const mobileOffset = index % 2 === 1 ? "mt-8" : "mt-0";
                const desktopOffset =
                  DESKTOP_STAGGER[index % DESKTOP_STAGGER.length];

                return (
                  <VideoCover
                    key={video.slug}
                    video={video}
                    isNew={isNew}
                    tall={tall}
                    className={`${mobileOffset} ${desktopOffset}`}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Desktop right column: logo + vertical menu */}
        <aside className="hidden md:flex md:w-[200px] md:shrink-0 md:flex-col md:pt-[14px]">
          <div className="mb-[190px]">
            <BrandLogo />
          </div>
          <SideMenu active="videos" variant="desktop" />
        </aside>
      </div>

      {/* Mobile bottom nav */}
      <SideMenu active="videos" variant="mobile" />
    </main>
  );
}
