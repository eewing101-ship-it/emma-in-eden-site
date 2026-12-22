import Image from "next/image";
import Link from "next/link";
import type { Video } from "@/types";

interface VideoCoverProps {
  video: Video;
  isNew?: boolean;
  tall?: boolean;
  className?: string;
}

export function VideoCover({
  video,
  isNew = false,
  tall = true,
  className = "",
}: VideoCoverProps) {
  return (
    <Link
      href={`/videos/${video.slug}`}
      className={`eie-link video-cover group block ${className}`.trim()}
    >
      <div
        className={`video-cover-frame relative w-full bg-light-green/20 ${
          tall ? "aspect-[168/280] md:aspect-[222/430]" : "aspect-[168/250] md:aspect-[222/394]"
        }`}
      >
        <Image
          src={video.screenshotSrc}
          alt=""
          fill
          sizes="(max-width: 767px) 45vw, 222px"
          className="object-cover"
        />
        {isNew && (
          <span className="absolute left-[14px] top-[14px] rounded-full bg-white px-[0.8em] pb-[0.6em] pt-[0.5em] text-[0.9em] font-medium leading-none text-pomegranate">
            New
          </span>
        )}
      </div>
      <span className="mt-3 block leading-[1.35]">{video.title}</span>
    </Link>
  );
}
