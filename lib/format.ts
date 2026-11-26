const numberFormatter = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
const compactFormatter = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const dateFormatter = new Intl.DateTimeFormat("en", {
  weekday: "short",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});

export const formatNumber = (value: number) => numberFormatter.format(value);
export const formatCompact = (value: number) => compactFormatter.format(value);
export const formatDateTime = (iso: string) => dateFormatter.format(new Date(iso));
