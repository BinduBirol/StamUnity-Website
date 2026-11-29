import { cn } from "@/lib/cn";

const avatarColors = ["bg-brand-500", "bg-teal-500", "bg-amber-500", "bg-coral-500", "bg-violet-500"];

interface ActivityIndicatorProps {
  className?: string;
  /** Animate the typing dots. When false the dots rest dim and still. */
  active?: boolean;
}

/**
 * Decorative "members are around and typing" cue: a stack of avatar dots in the logo's
 * five colours next to a chat bubble with bouncing typing dots. Hidden from assistive tech;
 * motion stops for reduced-motion users.
 */
export function ActivityIndicator({ className, active = true }: ActivityIndicatorProps) {
  return (
    <div aria-hidden className={cn("flex items-center justify-between gap-3", className)}>
      <div className="flex -space-x-2">
        {avatarColors.map((color, index) => (
          <span
            key={color}
            className={cn("size-6 rounded-full border-2 border-surface", color, !active && "opacity-40")}
            style={{ zIndex: avatarColors.length - index }}
          />
        ))}
      </div>
      <div className="flex items-center gap-1 rounded-full rounded-bl-sm bg-accent-soft px-3 py-2">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className={cn("size-1.5 rounded-full bg-brand-500", active ? "animate-typing" : "opacity-40")}
            style={active ? { animationDelay: `${index * 0.18}s` } : undefined}
          />
        ))}
      </div>
    </div>
  );
}
