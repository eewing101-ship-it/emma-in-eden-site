import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";

export default function NotFound() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-[1280px] overflow-x-clip px-5 pb-12 pt-[14px] md:px-[30px] md:pt-7">
      <div className="mb-10">
        <BrandLogo />
      </div>

      <div className="max-w-[760px]">
        <h1
          className="heading-display text-pomegranate"
          style={{
            fontSize: "clamp(48px, 7vw, 88px)",
          }}
        >
          Sorry, this page doesn&apos;t exist or may have moved.
        </h1>

        <div className="menu-line mt-10 pl-6" style={{ "--line-inset": "6px" } as React.CSSProperties}>
          <Link
            href="/videos"
            className="eie-link inline-flex min-h-[44px] items-center text-[24px] font-medium text-dark-green"
          >
            Shop videos
          </Link>
        </div>
      </div>
    </main>
  );
}
