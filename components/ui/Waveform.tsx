import { cn } from "@/lib/cn";

const palette = ["bg-brand-500", "bg-teal-500", "bg-amber-500", "bg-coral-500", "bg-violet-500"];

const compactBars = [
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

/** Denser, organic-looking bars for the full-width variant (deterministic, so SSR-safe). */
const fillBars = Array.from({ length: 30 }, (_, i) => ({
  h: 28 + Math.round(72 * Math.abs(Math.sin(i * 0.62) * Math.cos(i * 0.27 + 0.4))),
  color: palette[i % palette.length],
}));

interface WaveformProps {
  className?: string;
  /** Animate the bars. When false the wave rests flat and dim. */
  active?: boolean;
  /** Stretch across the full width of the parent, with more, finer bars. */
  fill?: boolean;
}

/**
 * Decorative sound-wave in the logo's five colours. Hidden from assistive tech;
 * motion stops for reduced-motion users.
 */
export function Waveform({ className, active = true, fill = false }: WaveformProps) {
  const bars = fill ? fillBars : compactBars;

  return (
    <div
      aria-hidden
      className={cn("flex items-center", fill ? "h-10 w-full gap-[3px]" : "h-8 gap-[3px]", className)}
    >
      {bars.map((bar, index) => (
        <span
          key={index}
          className={cn(
            "origin-center rounded-full",
            fill ? "min-w-[2px] flex-1" : "w-[3px]",
            active ? "animate-wave" : "opacity-40",
            bar.color,
          )}
          style={
            active
              ? {
                  height: `${bar.h}%`,
                  animationDelay: `${index * (fill ? 0.07 : 0.12)}s`,
                  ...(fill ? { animationDuration: `${1.2 + (index % 5) * 0.18}s` } : {}),
                }
              : { height: "18%" }
          }
        />
      ))}
    </div>
  );
}
