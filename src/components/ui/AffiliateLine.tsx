import Link from "next/link";
import { siteConfig } from "@/lib/site";

interface AffiliateLineProps {
  className?: string;
}

export function AffiliateLine({ className = "" }: AffiliateLineProps) {
  return (
    <p className={`affiliate-line ${className}`.trim()}>
      {siteConfig.affiliateLine}{" "}
      <Link
        href="/disclosure"
        className="eie-link text-pomegranate underline underline-offset-4"
      >
        Affiliate disclosure
      </Link>
    </p>
  );
}
