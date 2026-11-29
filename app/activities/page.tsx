import Image from "next/image";
import { Check } from "lucide-react";
import { accentClass } from "@/lib/accent";
import { activities } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";

export const metadata = buildMetadata({
  title: "Online Speaking Practice & Activities",
  description:
    "Explore StamUnity’s online speaking practice: voice and video chats, read-aloud sessions, roleplay, table topics, casual hangouts and peer support.",
  path: "/activities",
});

export default function ActivitiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Activities", path: "/activities" }])} />
      <PageHero
        eyebrow="Activities"
        title="Ways to practise, connect and be heard"
        description="Everything here is optional and at your own pace. Join in, take a turn, or just listen — all of it counts."
      />

      <Container className="py-8 sm:py-12">
        {activities.map(({ slug, title, summary, description, details, goodFor, icon: Icon, accent, screenshots }, index) => (
          <article
            key={slug}
            id={slug}
            aria-labelledby={`${slug}-title`}
            className={`${accentClass(accent)} grid scroll-mt-24 items-center gap-10 border-b border-line py-16 last:border-b-0 lg:grid-cols-2 lg:gap-16`}
          >
            {/* Text side. Sides alternate down the page on large screens. */}
            <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
              <div className="flex items-center gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <Icon aria-hidden className="size-7" strokeWidth={1.75} />
                </span>
                <p aria-hidden className="text-sm font-bold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
              </div>

              <h2 id={`${slug}-title`} className="mt-5 text-3xl font-bold sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-lg text-muted">{description}</p>

              <ul className="mt-6 space-y-3">
                {details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 text-accent" strokeWidth={2.5} />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 rounded-2xl bg-accent-soft px-5 py-4 text-sm">
                <span className="font-semibold">Good for: </span>
                <span className="text-muted">{goodFor}</span>
              </p>
            </div>

            {/* Visual side: Discord screenshots on a soft tinted backdrop, or a summary panel when there are none. */}
            <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
              {screenshots && screenshots.length > 0 ? (
                <div className="space-y-6 rounded-3xl bg-accent-soft p-4 sm:p-6">
                  {screenshots.map((shot) => (
                    <figure key={shot.src} className="mx-auto w-full" style={{ maxWidth: shot.width }}>
                      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lg shadow-brand-900/10 dark:shadow-none">
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          width={shot.width}
                          height={shot.height}
                          sizes="(min-width: 1024px) 520px, 100vw"
                          className="h-auto w-full"
                        />
                      </div>
                      {shot.caption && (
                        <figcaption className="mt-3 text-center text-sm text-muted">{shot.caption}</figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl bg-accent-soft p-8 text-center sm:p-10">
                  <Icon aria-hidden className="size-14 text-accent" strokeWidth={1.5} />
                  <p className="mt-6 max-w-sm text-xl font-semibold">{summary}</p>
                </div>
              )}
            </div>
          </article>
        ))}

        <p className="pb-6 text-center text-sm text-muted">
          Sessions and events are announced inside the Discord server.
        </p>
      </Container>

      <CtaBanner />
    </>
  );
}
