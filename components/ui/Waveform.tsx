import { cn } from "@/lib/cn";

const bars = [
  { h: 40, color: "bg-brand-500" },
  { h: 70, color: "bg-teal-500" },
  { h: 100, color: "bg-amber-500" },
  { h: 60, color: "bg-coral-500" },
  { h: 85, color: "bg-violet-500" },
  { h: 45, color: "bg-brand-500" },
  { h: 95, color: "bg-teal-500" },
  { h: 55, color: "bg-amber-500" },
  { h: 75, color: "bg-coral-500" },
  { h: 35, color: "bg-violet-500" },
];

/**
 * Decorative sound-wave in the logo's five colours. Animated by default; pass
 * `active={false}` for a flat, resting wave (e.g. nobody is in the voice room).
 * Hidden from assistive tech; motion stops for reduced-motion users.
 */
export function Waveform({ className, active = true }: { className?: string; active?: boolean }) {
  return (
    <div aria-hidden className={cn("flex h-8 items-center gap-[3px]", className)}>
      {bars.map((bar, index) => (
        <span
          key={index}
          className={cn(
            "w-[3px] origin-center rounded-full",
            active ? "animate-wave" : "opacity-40",
            bar.color,
          )}
          style={active ? { height: `${bar.h}%`, animationDelay: `${index * 0.12}s` } : { height: "20%" }}
        />
      ))}
    </div>
  );
}
