import { ArrowUpRight } from "lucide-react";
import { articles, resourceOrganisations } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";

export const metadata = buildMetadata({
  title: "Stuttering Resources & Educational Articles",
  description:
    "Plain-language articles about stuttering, tips for supporters, and trusted organisations offering information and support for people who stutter.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Resources", path: "/resources" }])} />
      <PageHero
        eyebrow="Resources"
        title="Understand stuttering, find support"
        description="Short educational articles and links to trusted organisations. StamUnity is a peer community — this is general information, not medical advice."
      />

      <Section labelledBy="articles-title" containerSize="narrow">
        <SectionHeading id="articles-title" eyebrow="Articles" title="Learn the basics" />

        <nav aria-label="Articles on this page" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {articles.map(({ slug, title }) => (
              <li key={slug}>
                <a
                  href={`#${slug}`}
                  className="inline-block rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted transition-colors hover:text-fg"
                >
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 divide-y divide-line">
          {articles.map(({ slug, title, summary, paragraphs, list, closing }) => (
            <article key={slug} id={slug} aria-labelledby={`${slug}-title`} className="scroll-mt-24 py-12">
              <h3 id={`${slug}-title`} className="text-2xl font-semibold sm:text-3xl">
                {title}
              </h3>
              <p className="mt-3 text-lg text-muted">{summary}</p>

              <div className="mt-6 space-y-5 leading-relaxed">
                {paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                {list && (
                  <div>
                    <h4 className="font-sans text-base font-semibold">{list.heading}</h4>
                    <ul className="mt-3 list-disc space-y-2.5 pl-5 marker:text-brand-500">
                      {list.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {closing && <p className="text-muted">{closing}</p>}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="orgs-title" tone="muted">
        <SectionHeading
          id="orgs-title"
          eyebrow="Organisations"
          title="Trusted places to learn more"
          description="These independent organisations offer information, events and support. They are listed for your convenience; StamUnity isn’t affiliated with them."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {resourceOrganisations.map(({ name, url, description }) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-3xl border border-line bg-surface p-7 transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="flex items-start justify-between gap-4">
                  <span className="text-lg font-semibold">{name}</span>
                  <ArrowUpRight
                    aria-hidden
                    className="mt-1 size-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-brand-300"
                  />
                </span>
                <span className="mt-2 block text-muted">{description}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="pro-title" containerSize="narrow">
        <SectionHeading id="pro-title" eyebrow="Professional support" title="Working with a specialist" />
        <p className="mt-6 text-lg text-muted">
          If you or your child would like one-to-one support, look for a speech-language pathologist
          (speech and language therapist) who has experience with stuttering. The organisations above can
          usually point you towards services in your region. Peer practice at StamUnity can sit alongside
          professional help — it doesn’t replace it.
        </p>
      </Section>

      <CtaBanner />
    </>
  );
}
