import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container size="narrow" className="py-28 text-center">
      <p className="text-gradient text-7xl font-extrabold">404</p>
      <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">We couldn’t find that page</h1>
      <p className="mt-4 text-lg text-muted">
        No rush — it may have moved, or the link might be mistyped. Let’s get you back on track.
      </p>
      <ButtonLink href="/" size="lg" className="mt-8" icon={<ArrowRight aria-hidden className="size-4" />}>
        Back to the homepage
      </ButtonLink>
    </Container>
  );
}
