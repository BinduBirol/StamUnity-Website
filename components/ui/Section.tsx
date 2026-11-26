import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";

interface SectionProps {
  id?: string;
  /** id of the heading inside the section, for an accessible landmark name. */
  labelledBy?: string;
  tone?: "default" | "muted";
  className?: string;
  containerSize?: "default" | "narrow";
  children: ReactNode;
}

export function Section({
  id,
  labelledBy,
  tone = "default",
  className,
  containerSize = "default",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-20 py-20 sm:py-28", tone === "muted" && "bg-surface-muted", className)}
    >
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Use "h1" only for the single page title. */
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="mb-4 text-sm font-semibold tracking-wide text-brand-600 uppercase dark:text-brand-300">
          {eyebrow}
        </p>
      )}
      <Tag id={id} className="text-3xl font-bold sm:text-4xl lg:text-[2.75rem]">
        {title}
      </Tag>
      {description && <p className="mt-5 text-lg text-muted">{description}</p>}
    </div>
  );
}
