import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border py-8 text-xs leading-relaxed text-muted">
      <Container>
        <p>
          {siteConfig.footerDisclosure} &middot;{" "}
          <Link
            href="/disclosure"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            Affiliate disclosure
          </Link>{" "}
          &middot; &copy; {siteConfig.copyrightYear} {siteConfig.name}
        </p>
      </Container>
    </footer>
  );
}
