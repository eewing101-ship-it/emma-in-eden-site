import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Emma in Eden, home"
      className={`eie-link inline-block w-[104px] shrink-0 md:w-[190px] ${className}`.trim()}
    >
      <Image
        src="/logo-eie.svg"
        alt=""
        width={190}
        height={111}
        priority
        className="block h-auto w-full"
      />
    </Link>
  );
}
