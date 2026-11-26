import { ChevronDown } from "lucide-react";
import { accentAt, accentClass } from "@/lib/accent";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JoinButton } from "@/components/ui/JoinButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";

export const metadata = buildMetadata({
  title: "How to Join the StamUnity Community",
  description:
    "How to join StamUnity on Discord and what to expect as a newcomer: no pressure to speak, listening is welcome, and everyone goes at their own pace.",
  path: "/join",
});

const steps = [
  {
    title: "Open the invite",
    text: "Use the Join StamUnity button on this page. It takes you to our Discord invitation.",
  },
  {
    title: "Sign in to Discord",
    text: "Log in, or create a free Discord account if you don’t have one. Discord has its own age and safety requirements.",
  },
  {
    title: "Read the welcome information",
    text: "Take a minute to look through the server’s welcome channels so you know how things work.",
  },
  {
    title: "Say hello — when you’re ready",
    text: "Introducing yourself is optional. A simple “hi” is plenty, and so is just reading along.",
  },
  {
    title: "Join a voice room at your own pace",
    text: "Listen first if you like. Come in with your microphone off, camera off, or both. Speak whenever it feels right.",
  },
];

const expectations = [
  "No pressure to speak, introduce yourself or turn on your camera.",
  "Pauses, repetitions, blocks and prolongations are normal and welcome.",
  "Nobody finishes your sentences or tells you to slow down.",
  "People from many countries, speaking many languages.",
  "A mix of structured practice and relaxed conversation.",
  "Supporters, friends and family are welcome too.",
];

const faqs = [
  {
    question: "Do I have to stutter to join?",
    answer:
      "No. StamUnity welcomes people who stutter, people working on their fluency, and supporters, friends, family and anyone who wants to understand stuttering better.",
  },
  {
    question: "Do I have to speak?",
    answer:
      "Never. Listening counts as taking part, and many members start by listening before they speak.",
  },
  {
    question: "Do I need a camera?",
    answer:
      "No. Voice and video rooms are both available, and you choose whether to use a microphone, a camera, both or neither.",
  },
  {
    question: "Which languages are used?",
    answer:
      "The community is multilingual. Conversations happen in the languages the people in each room share.",
  },
  {
    question: "Is StamUnity speech therapy?",
    answer:
      "No. StamUnity is a peer community for practice, connection and understanding. It doesn’t offer therapy or medical advice, but it can complement professional support.",
  },
];

export default function JoinPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Join", path: "/join" }])} />
      <PageHero
        eyebrow="Join"
        title="Join StamUnity in a few simple steps"
        description="Joining is as easy as opening an invite. Here’s how it works and what to expect when you arrive."
      >
        <JoinButton size="lg" />
      </PageHero>

      <Section labelledBy="steps-title">
        <SectionHeading id="steps-title" eyebrow="How to join" title="Five steps, no rush" />
        <ol className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {steps.map(({ title, text }, index) => (
            <li key={title} className={`${accentClass(accentAt(index))} flex gap-5`}>
              <span
                aria-hidden
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-lg font-bold text-accent"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-1.5 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="expect-title" tone="muted">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHeading
            id="expect-title"
            eyebrow="What to expect"
            title="A space that moves at your pace"
          />
          <ul className="space-y-4">
            {expectations.map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-line pb-4 last:border-b-0">
                <span
                  aria-hidden
                  className="mt-2.5 size-2 shrink-0 rounded-full bg-brand-500 dark:bg-brand-400"
                />
                <span className="text-lg">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="faq-title" containerSize="narrow">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Common questions" />
        <div className="mt-10 divide-y divide-line border-y border-line">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBanner showSecondary={false} title="Ready when you are." />
    </>
  );
}
