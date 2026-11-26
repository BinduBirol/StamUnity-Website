import Link from "next/link";
import { Check } from "lucide-react";
import { accentAt, accentClass } from "@/lib/accent";
import { values, whoIsWelcome } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";

export const metadata = buildMetadata({
  title: "About Our Stuttering Support Community",
  description:
    "Learn about StamUnity’s mission and values: a global, multilingual stuttering support community where you can take your time and speak without pressure.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageHero
        eyebrow="About"
        title="A community where stuttering is welcome"
        description="StamUnity is a global online community for people who stutter and the people who support them — a place to speak at your own pace and be understood."
      />

      <Section labelledBy="mission-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading id="mission-title" eyebrow="Our mission" title="Connection without pressure" />
          <div className="space-y-5 text-lg text-muted">
            <p>
              Our mission is to give people who stutter — and those who care about them — a welcoming
              place to connect, practise speaking and understand each other, without anyone expecting
              perfect fluency.
            </p>
            <p>
              Stuttering can be isolating. Many of us have spent years avoiding words, situations or
              conversations. StamUnity exists so that practising, sharing experiences and simply
              chatting can happen alongside people who understand — and who will wait.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="values-title" tone="muted">
        <SectionHeading
          id="values-title"
          eyebrow="Our values"
          title="What we hold to"
          description="These ideas shape every activity and every conversation in the community."
        />
        <ol className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {values.map(({ title, text }, index) => (
            <li key={title} className={`${accentClass(accentAt(index))} flex gap-5 border-t border-line pt-6`}>
              <span aria-hidden className="text-2xl font-bold text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-1.5 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="who-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading id="who-title" eyebrow="Our community" title="Global, multilingual and open" />
          <div>
            <p className="text-lg text-muted">
              StamUnity isn’t tied to one country, culture or language. Members join from different
              parts of the world, and conversations happen in the languages people share.
            </p>
            <h3 className="mt-8 text-2xl font-bold">Who is welcome</h3>
            <ul className="mt-4 space-y-3">
              {whoIsWelcome.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check
                    aria-hidden
                    className="mt-1 size-5 shrink-0 text-brand-600 dark:text-brand-300"
                    strokeWidth={2.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="background-title" tone="muted">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading id="background-title" eyebrow="Background" title="How StamUnity works" />
          <article className="space-y-5 text-lg text-muted">
            <p>
              The community lives on Discord. That’s where members meet in voice and video rooms, post
              in text channels, and find out about upcoming activities such as read-alouds, roleplays,
              table topics and hangouts.
            </p>
            <p>
              A Discord bot helps keep activities running smoothly. In future it will also power the
              live statistics on our{" "}
              <Link href="/community" className="font-medium text-fg underline underline-offset-4">
                community page
              </Link>
              .
            </p>
            <h3 className="pt-3 text-2xl font-bold text-fg">What StamUnity is not</h3>
            <p>
              StamUnity is a peer community. It isn’t speech therapy, and nothing here is medical advice.
              If you’d like professional support, a speech-language pathologist with experience in
              fluency can help — our{" "}
              <Link href="/resources" className="font-medium text-fg underline underline-offset-4">
                resources page
              </Link>{" "}
              lists places to start.
            </p>
          </article>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
