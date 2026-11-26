import Image from "next/image";
import { Users } from "lucide-react";
import { cn } from "@/lib/cn";

interface ImagePlaceholderProps {
  /** Descriptive alt text — written for the photo that will eventually replace the placeholder. */
  alt: string;
  /**
   * Path to a real image in /public (e.g. "/images/hero.jpg").
   * When omitted, a neutral, theme-aware placeholder is rendered instead.
   */
  src?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Drop-in slot for photography of diverse people communicating and connecting online.
 * Pass `src` once real, properly licensed photos are available; until then it renders a calm placeholder.
 */
export function ImagePlaceholder({
  alt,
  src,
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  className,
}: ImagePlaceholderProps) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden rounded-3xl", className)}>
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-3xl border border-line bg-surface-muted text-brand-500",
        className,
      )}
    >
      <Users aria-hidden className="size-12" strokeWidth={1.5} />
    </div>
  );
}
