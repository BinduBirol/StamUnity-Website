import Image from "next/image";
import { cn } from "@/lib/cn";

/** Members orbiting the logo, in the logo's five colours. `angle` is where the dot starts on its ring. */
const outerDots = [
  { color: "bg-brand-500", angle: 12, size: "size-4" },
  { color: "bg-amber-500", angle: 132, size: "size-3" },
  { color: "bg-coral-500", angle: 248, size: "size-3.5" },
];
const innerDots = [
  { color: "bg-teal-500", angle: 70, size: "size-3" },
  { color: "bg-violet-500", angle: 220, size: "size-3.5" },
];

interface RingProps {
  className: string;
  spin: string;
  dots: typeof outerDots;
  dashed?: boolean;
}

/** One orbit: a faint ring that turns slowly, carrying a few coloured "member" dots. */
function Ring({ className, spin, dots, dashed }: RingProps) {
  return (
    <div
      aria-hidden
      className={cn("absolute rounded-full border border-brand-500/20 dark:border-brand-400/25", dashed && "border-dashed", spin, className)}
    >
      {dots.map((dot) => (
        <span key={dot.color} className="absolute inset-0" style={{ transform: `rotate(${dot.angle}deg)` }}>
          <span
            className={cn(
              "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-md shadow-black/15 ring-2 ring-white dark:ring-surface",
              dot.color,
              dot.size,
            )}
          />
        </span>
      ))}
    </div>
  );
}

/**
 * The hero's logo showpiece: the mark stays upright and gently floats while two orbits of
 * coloured dots circle it in opposite directions, like members gathering around a conversation.
 * Everything here is decorative; motion stops for reduced-motion users.
 */
export function HeroLogoStage() {
  return (
    <div className="relative aspect-square w-full">
      {/* Slowly turning colour wash behind the mark. */}
      <div aria-hidden className="absolute inset-[10%] animate-spin-slow rounded-full opacity-50 blur-3xl dark:opacity-35">
        <div
          className="size-full rounded-full"
          style={{
            background:
              "conic-gradient(from 0deg, rgb(63 141 223 / 0.55), rgb(53 185 189 / 0.5), rgb(250 175 58 / 0.45), rgb(253 134 140 / 0.5), rgb(113 105 217 / 0.55), rgb(63 141 223 / 0.55))",
          }}
        />
      </div>

      {/* Soft disc the logo sits on. */}
      <div
        aria-hidden
        className="absolute inset-[13%] rounded-full border border-line bg-surface/80 shadow-xl shadow-brand-900/10 backdrop-blur-sm dark:shadow-none"
      />

      <Ring className="inset-0" spin="animate-orbit" dots={outerDots} dashed />
      <Ring className="inset-[7%]" spin="animate-orbit-reverse" dots={innerDots} />

      <div className="absolute inset-[20%] animate-float">
        <Image
          src="/logo-mark.png"
          alt="StamUnity logo: three people above a speech bubble with a sound wave inside"
          width={768}
          height={768}
          priority
          sizes="(min-width: 1024px) 400px, 70vw"
          className="h-full w-full object-contain dark:hidden drop-shadow-[0_12px_24px_rgba(47,111,202,0.25)]"
        />
        <Image
          src="/logo-mark-dark.png"
          alt="StamUnity logo: three people above a speech bubble with a sound wave inside"
          width={768}
          height={768}
          priority
          sizes="(min-width: 1024px) 400px, 70vw"
          className="hidden h-full w-full object-contain dark:block drop-shadow-[0_12px_24px_rgba(47,111,202,0.25)]"
        />
      </div>
    </div>
  );
}
