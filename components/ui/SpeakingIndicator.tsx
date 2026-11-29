import { Mic } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Mic icon with soft pulsing rings, like a "speaking" ring in Discord.
 * Rings and bars only animate while `active`; decorative, so hidden from assistive tech.
 * Colours come from the surrounding accent class (`accent-*`).
 */
export function SpeakingIndicator({
  active,
  className,
  compact = false,
}: {
  active: boolean;
  className?: string;
  /** Smaller 32px version for compact cards. */
  compact?: boolean;
}) {
  const size = compact ? "size-8" : "size-10";
  return (
    <span aria-hidden className={cn("relative flex items-center justify-center", size, className)}>
      {active && (
        <>
          <span className="absolute inset-0 animate-speak rounded-full bg-accent/40" />
          <span
            className="absolute inset-0 animate-speak rounded-full bg-accent/40"
            style={{ animationDelay: "0.9s" }}
          />
        </>
      )}
      <span className={cn("relative flex items-center justify-center rounded-full bg-accent-soft text-accent", size)}>
        <Mic className={compact ? "size-3.5" : "size-4"} />
      </span>
    </span>
  );
}
