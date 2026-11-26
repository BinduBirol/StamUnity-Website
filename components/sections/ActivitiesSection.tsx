import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { accentClass } from "@/lib/accent";
import { activities } from "@/lib/content";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";

export function ActivitiesSection() {
  return (
    <Section id="what-you-can-do" labelledBy="activities-title" tone="muted">
      <SectionHeading
        id="activities-title"
        eyebrow="What you can do here"
        title="Practise, talk, or just be around people who get it"
        description="Join as many or as few activities as you like. Nothing is compulsory, and you can always just listen."
      />

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {activities.map(({ slug, title, summary, icon: Icon, accent }) => (
          <li key={slug}>
            <article
              className={`${accentClass(accent)} group relative h-full rounded-3xl border border-line bg-surface p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-brand-900/5 dark:hover:shadow-none`}
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Icon aria-hidden className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-xl font-bold tracking-tight">
                <Link
                  href={`/activities#${slug}`}
                  className="after:absolute after:inset-0 after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[var(--ring)]"
                >
                  {title}
                </Link>
              </h3>
              <p className="mt-2.5 text-muted">{summary}</p>
              <ArrowRight
                aria-hidden
                className="mt-5 size-4 text-accent transition-transform group-hover:translate-x-1"
              />
            </article>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <ButtonLink href="/activities" variant="secondary" icon={<ArrowRight aria-hidden className="size-4" />}>
          See every activity in detail
        </ButtonLink>
      </div>
    </Section>
  );
}
