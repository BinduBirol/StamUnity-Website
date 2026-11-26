import { accentAt, accentClass } from "@/lib/accent";
import { philosophy } from "@/lib/content";
import { Container } from "@/components/ui/Container";

/** Philosophy band adapts its surface and text to the selected theme. */
export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-title"
      className="scroll-mt-20 border-y border-line bg-gradient-to-b from-surface-muted to-surface py-20 text-fg sm:py-28 dark:border-white/5 dark:from-[#101b45] dark:to-[#0b1229] dark:text-white"
    >
      <Container>
        <p className="mb-4 text-sm font-semibold tracking-wide text-brand-600 uppercase dark:text-brand-300">
          Our philosophy
        </p>
        <h2 id="philosophy-title" className="max-w-2xl text-3xl font-bold sm:text-4xl lg:text-[2.75rem]">
          Speaking isn’t a performance. It’s a connection.
        </h2>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {philosophy.map(({ title, text }, index) => {
            const accent = accentAt(index === 3 ? 4 : index); // blue, teal, amber, violet
            return (
              <li
                key={title}
                className={`${accentClass(accent)} rounded-3xl border border-line bg-surface p-6 dark:border-white/10 dark:bg-white/[0.04]`}
              >
                <span
                  aria-hidden
                  className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent"
                >
                  {index + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted dark:text-brand-100/75">{text}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
