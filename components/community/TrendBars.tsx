import type { TimeSeriesPoint } from "@/types/community";
import { formatNumber } from "@/lib/format";

interface TrendBarsProps {
  points: TimeSeriesPoint[];
  /** Describes the series for assistive technology, e.g. "Members over time". */
  label: string;
}

/** Lightweight, dependency-free bar chart for time series. Rendered on the server. */
export function TrendBars({ points, label }: TrendBarsProps) {
  if (points.length === 0) {
    return <p className="text-sm text-muted">No data yet.</p>;
  }

  const max = Math.max(...points.map((point) => point.value), 1);
  const first = points[0];
  const last = points[points.length - 1];

  return (
    <figure>
      <div
        role="img"
        aria-label={`${label}: ${formatNumber(first.value)} on ${first.date}, ${formatNumber(last.value)} on ${last.date}.`}
        className="flex h-32 items-end gap-1"
      >
        {points.map((point) => (
          <div
            key={point.date}
            title={`${point.date}: ${formatNumber(point.value)}`}
            className="min-w-[2px] flex-1 rounded-t bg-accent/70"
            style={{ height: `${Math.max((point.value / max) * 100, 2)}%` }}
          />
        ))}
      </div>
      <figcaption className="mt-2 flex justify-between text-xs text-muted">
        <span>{first.date}</span>
        <span>{last.date}</span>
      </figcaption>
    </figure>
  );
}
