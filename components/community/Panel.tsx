import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { accentClass, type Accent } from "@/lib/accent";
import { cn } from "@/lib/cn";

interface PanelProps {
  title: string;
  icon: LucideIcon;
  description?: string;
  badge?: ReactNode;
  accent?: Accent;
  className?: string;
  children?: ReactNode;
}

/** Shared card frame for every dashboard block (placeholder or live). */
export function Panel({ title, icon: Icon, description, badge, accent = "blue", className, children }: PanelProps) {
  return (
    <article className={cn(accentClass(accent), "rounded-3xl border border-line bg-surface p-6 sm:p-7", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
            <Icon aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <h3 className="text-base font-semibold tracking-tight">{title}</h3>
        </div>
        {badge}
      </div>
      {description && <p className="mt-4 text-sm text-muted">{description}</p>}
      {children && <div className="mt-5">{children}</div>}
    </article>
  );
}
