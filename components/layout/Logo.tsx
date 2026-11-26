import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/** The StamUnity logo mark (transparent PNG, works on light and dark). */
export function LogoMark({ className, size = 36 }: { className?: string; size?: number }) {
  return (
    <Image
      src="/logo-mark.png"
      alt=""
      aria-hidden
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      style={{ width: size, height: size }}
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="StamUnity — home"
      className={cn("inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight", className)}
    >
      <LogoMark size={36} />
      <span>
        <span className="text-fg">Stam</span>
        <span className="text-brand-600 dark:text-brand-400">Unity</span>
      </span>
    </Link>
  );
}
