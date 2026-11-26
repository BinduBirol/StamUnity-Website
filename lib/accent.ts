/**
 * The logo's five colours, exposed as per-element accents.
 * Add the returned class to any wrapper, then use `bg-accent-soft` / `text-accent` inside it.
 * The CSS variables live in app/globals.css (and switch automatically in dark mode).
 */
export type Accent = "blue" | "teal" | "amber" | "coral" | "violet";

export const accentOrder: Accent[] = ["blue", "teal", "amber", "coral", "violet"];

export const accentClass = (accent: Accent) => `accent-${accent}`;

/** Cycle through accents by index (for numbered lists and grids). */
export const accentAt = (index: number): Accent => accentOrder[index % accentOrder.length];
