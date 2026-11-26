/** Tiny class-name joiner — avoids pulling in a dependency just for this. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
