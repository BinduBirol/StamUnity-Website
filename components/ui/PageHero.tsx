import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

/** Header block for inner pages. Renders the page's single <h1>. */
export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <header className="bg-wash border-b border-line">
      <Container className="py-16 sm:py-24">
        <p className="mb-4 text-sm font-semibold tracking-wide text-brand-600 uppercase dark:text-brand-300">
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{description}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </header>
  );
}
