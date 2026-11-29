import { cn } from "@/lib/cn";

interface TypingBubbleProps {
  className?: string;
  /** Bounce the dots. When false they rest dim and still. */
  active?: boolean;
}

/**
 * Decorative "someone is typing" chat bubble with three bouncing dots. Hidden from assistive tech;
 * motion stops for reduced-motion users.
 */
export function TypingBubble({ className, active = true }: TypingBubbleProps) {
  return (
    <span
      aria-hidden
      className={cn("inline-flex items-center gap-1 rounded-full rounded-bl-sm bg-accent-soft px-2.5 py-1.5", className)}
    >
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className={cn("size-1.5 rounded-full bg-accent", active ? "animate-typing" : "opacity-40")}
          style={active ? { animationDelay: `${index * 0.18}s` } : undefined}
        />
      ))}
    </span>
  );
}
