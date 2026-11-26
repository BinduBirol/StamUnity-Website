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
 * Decorative animated sound-wave in the logo's five colours.
 * Hidden from assistive tech; motion stops for reduced-motion users.
 */
export function Waveform({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex h-8 items-center gap-[3px]", className)}>
      {bars.map((bar, index) => (
        <span
          key={index}
          className={cn("w-[3px] origin-center animate-wave rounded-full", bar.color)}
          style={{ height: `${bar.h}%`, animationDelay: `${index * 0.12}s` }}
        />
      ))}
    </div>
  );
}
