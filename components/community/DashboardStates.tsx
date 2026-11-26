import { TriangleAlert } from "lucide-react";
import { dashboardPanels } from "@/components/community/dashboardPanels";

/** Loading skeleton — mirrors the dashboard grid so the layout doesn't jump. */
export function DashboardSkeleton() {
  return (
    <div role="status" aria-live="polite" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <span className="sr-only">Loading community statistics…</span>
      {dashboardPanels.map(({ key }) => (
        <div key={key} aria-hidden className="h-52 animate-pulse rounded-3xl border border-line bg-surface-muted" />
      ))}
    </div>
  );
}

/** Shown when the API is configured but the request failed. */
export function DashboardError({ message }: { message: string }) {
  return (
    <div role="alert" className="flex items-start gap-4 rounded-3xl border border-line bg-surface p-7">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl accent-amber bg-accent-soft text-accent">
        <TriangleAlert aria-hidden className="size-5" />
      </span>
      <div>
        <h3 className="font-sans text-base font-semibold">We couldn’t load the statistics</h3>
        <p className="mt-1 text-sm text-muted">
          {message} Please try again in a little while — the community itself is unaffected.
        </p>
      </div>
    </div>
  );
}
