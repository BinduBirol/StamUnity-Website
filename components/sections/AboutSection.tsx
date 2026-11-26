import { ArrowRight, Check, Globe } from "lucide-react";
import { whoIsWelcome } from "@/lib/content";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";

export function AboutSection() {
  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            id="about-title"
            eyebrow="About StamUnity"
            title="A community built around taking your time"
          />
          <div className="mt-6 space-y-5 text-lg text-muted">
            <p>
              StamUnity is an online community for people who stutter, hosted on Discord. Members talk
              in voice and video rooms, practise speaking together and share what stuttering is really
              like — in a space where nobody is waiting for you to finish.
            </p>
            <p>
              It exists because stuttering can feel isolating, and practising, venting or celebrating a
              good day shouldn’t have to happen alone. Here, a block or a repetition is simply part of
              the conversation.
            </p>
          </div>
          <ButtonLink
            href="/about"
            variant="ghost"
            className="mt-8 -ml-5"
            icon={<ArrowRight aria-hidden className="size-4" />}
          >
            More about our mission
          </ButtonLink>
        </div>

        <div className="self-center rounded-3xl border border-line bg-surface p-7 sm:p-9">
          <h3 className="text-xl font-bold">Who is welcome</h3>
          <ul className="mt-6 space-y-4">
            {whoIsWelcome.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
                  <Check aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 flex items-start gap-3 border-t border-line pt-6 text-sm text-muted">
            <Globe aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-600 dark:text-brand-300" />
            Members join from many countries and speak many languages — StamUnity isn’t tied to any one
            region or culture.
          </p>
        </div>
      </div>
    </Section>
  );
}
