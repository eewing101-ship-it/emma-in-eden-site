import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-20">
      <Container className="flex flex-col items-start gap-5">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Sorry, this page doesn&apos;t exist or may have moved.
        </h1>
        <Link
          href="/videos"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
        >
          Shop by video
        </Link>
      </Container>
    </section>
  );
}
