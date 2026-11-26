import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface BadgeProps {
  children: ReactNode;
  tone?: "brand" | "neutral";
  className?: string;
}

export function Badge({ children, tone = "brand", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        tone === "brand"
          ? "bg-brand-100 text-brand-800 dark:bg-brand-500/15 dark:text-brand-300"
          : "border border-line bg-surface text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
