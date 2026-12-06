import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata = buildMetadata({
  title: "Terms of Service for the StamUnity Bot",
  description:
    "The terms for using the StamUnity Discord bot, which provides speaking practice prompts and helps moderate the StamUnity community server.",
  path: "/terms",
});

const lastUpdated = "6 December 2026";

const sections: { title: string; body: string[] }[] = [
  {
    title: "1. Who these terms are for",
    body: [
      "These terms apply to anyone who uses the StamUnity bot (“the bot”) in the StamUnity Discord server. By using the bot or staying in the server, you agree to them. If you don’t agree, please stop using the bot and, if you wish, leave the server.",
      "You must also follow Discord’s own Terms of Service and Community Guidelines. If you are under the minimum age Discord requires in your country, you may not use the bot.",
    ],
  },
  {
    title: "2. What the bot does",
    body: [
      "The bot gives members practice prompts for speaking and conversation, and helps our volunteers moderate the server, for example by removing messages or applying warnings, timeouts or bans that break the server rules.",
      "It may also run community features such as events and resource posts. Features can be added, changed or removed at any time.",
    ],
  },
  {
    title: "3. Not therapy or medical advice",
    body: [
      "StamUnity is a peer community. The bot’s prompts are for casual practice only. They are not speech therapy, a medical service or a substitute for a qualified speech-language pathologist.",
      "Practising is optional. You decide whether, when and how to take part, and you can stop at any time without explanation.",
    ],
  },
  {
    title: "4. How we expect you to use it",
    body: [
      "Use the bot kindly and in line with the server rules. Please don’t try to overload, exploit, bypass or reverse-engineer the bot, use it to harass or impersonate anyone, or use it to break Discord’s rules or the law.",
      "Our moderators may restrict or remove your access to the bot, or to the server, if you break these terms or the server rules.",
    ],
  },
  {
    title: "5. Moderation",
    body: [
      "To moderate the server, the bot can see messages and activity in the channels it has access to. Automated actions can be wrong. If you think a moderation action was a mistake, contact the moderators in the server and we will review it.",
      "Moderation decisions are made in good faith to keep the community safe and welcoming, and the moderators have the final say.",
    ],
  },
  {
    title: "6. Your content and your information",
    body: [
      "You are responsible for what you post. You keep ownership of it, but by posting in the server you allow the bot and our moderators to process it as needed to run the features above.",
      "The bot only works through Discord, so Discord’s Privacy Policy also applies to your information. Please don’t share sensitive personal details in public channels.",
    ],
  },
  {
    title: "7. Availability and changes",
    body: [
      "The bot is run by volunteers and provided “as is”. It may go offline, make mistakes or change without notice, and we don’t promise that it will always be available or error-free.",
      "To the extent the law allows, StamUnity and its volunteers are not liable for losses arising from your use of the bot.",
      "We may update these terms from time to time. The date at the top of this page shows the latest version, and continuing to use the bot means you accept the changes.",
    ],
  },
  {
    title: "8. Contact",
    body: [
      "Questions, concerns or moderation appeals? Message the moderators in the StamUnity Discord server.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Terms of Service", path: "/terms" }])} />
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="The simple ground rules for using the StamUnity bot, which gives practice prompts and helps moderate our Discord server."
      />

      <Section labelledBy="terms-title">
        <div className="mx-auto max-w-3xl">
          <h2 id="terms-title" className="sr-only">
            Terms of Service
          </h2>
          <p className="text-sm text-muted">Last updated: {lastUpdated}</p>
          <div className="mt-8 space-y-10">
            {sections.map(({ title, body }) => (
              <section key={title}>
                <h3 className="font-sans text-xl font-semibold">{title}</h3>
                <div className="mt-3 space-y-4 text-muted">
                  {body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <p className="mt-12 text-sm text-muted">
            Join the conversation on our{" "}
            <a
              href={siteConfig.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-600 underline underline-offset-2 dark:text-brand-400"
            >
              Discord server
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
