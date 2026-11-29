import { Mic } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Mic icon with soft pulsing rings, like a "speaking" ring in Discord.
 * Rings and bars only animate while `active`; decorative, so hidden from assistive tech.
 * Colours come from the surrounding accent class (`accent-*`).
 */
export function SpeakingIndicator({ active, className }: { active: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn("relative flex size-10 items-center justify-center", className)}>
      {active && (
        <>
          <span className="absolute inset-0 animate-speak rounded-full bg-accent/40" />
          <span
            className="absolute inset-0 animate-speak rounded-full bg-accent/40"
            style={{ animationDelay: "0.9s" }}
          />
        </>
      )}
      <span className="relative flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
        <Mic className="size-4" />
      </span>
    </span>
  );
}
