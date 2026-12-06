import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How the StamUnity website and Discord bot handle information: what the bot sees, what it records, what the website stores, and your choices.",
  path: "/privacy",
});

const lastUpdated = "6 December 2026";

const sections: { title: string; body: string[] }[] = [
  {
    title: "1. Overview",
    body: [
      "StamUnity is a volunteer-run community for people who stutter and their supporters. This policy explains how the StamUnity website and the StamUnity Discord bot (“the bot”) handle information. We aim to collect as little as we need.",
      "The community itself runs on Discord, so Discord’s Privacy Policy also applies to everything you do there.",
    ],
  },
  {
    title: "2. What the bot can see and does with it",
    body: [
      "The bot can see information Discord provides to it for our server: your username and user ID, your roles, who invited you when you join, when you join or leave the server or a voice channel, and the commands you use. To moderate, it can also see messages in the channels it has access to.",
      "We use this to run practice prompts, give practice and language roles, keep the server safe, and help volunteers understand how the community is used. We do not sell your information or use it for advertising.",
    ],
  },
  {
    title: "3. What gets recorded",
    body: [
      "Some bot actions are posted to a private activity log channel that only moderators can read, for example members joining, who invited them, and voice channel joins and leaves.",
      "The bot also keeps small settings files, such as which language roles exist and where its panel messages are. It does not run a separate database of member profiles or message content. Roles you receive from the bot are stored by Discord on your account in our server.",
      "Moderation records, such as warnings, timeouts and bans, are handled through Discord and may be seen by moderators.",
    ],
  },
  {
    title: "4. What the website collects",
    body: [
      "The website has no accounts, forms or advertising. We don’t knowingly use tracking cookies. If you choose a light, dark or system theme, that choice is saved in your own browser’s local storage and is never sent to us.",
      "The site shows public community figures, such as how many people are in the Discord server, which it gets from Discord. Our hosting provider, Cloudflare, may process standard technical data such as IP addresses and request logs to deliver and protect the site.",
      "Links to Discord and social media take you to other services with their own privacy practices.",
    ],
  },
  {
    title: "5. Sharing",
    body: [
      "Moderators and the volunteers who run the bot and website can access the information described above. We share it with others only if the law requires it, or if it is needed to protect someone’s safety. Service providers such as Discord and Cloudflare process data to provide their services.",
    ],
  },
  {
    title: "6. How long we keep it",
    body: [
      "Messages and account data stay on Discord under its own rules. Activity log entries stay in the private log channel until moderators delete them. If you leave the server, roles tied to you are removed with your membership.",
    ],
  },
  {
    title: "7. Your choices",
    body: [
      "You can stop using the bot, leave the server, or remove the bot’s roles from yourself at any time. To ask what we hold about you, or to ask us to remove it, message the moderators in the Discord server and we will do what we reasonably can. Messages you post on Discord are controlled through Discord, and you can delete your own.",
      "Please don’t share sensitive personal or health details in public channels.",
    ],
  },
  {
    title: "8. Children",
    body: [
      "StamUnity follows Discord’s minimum age requirements. The bot and website are not meant for people under that age, and we don’t knowingly collect their information.",
    ],
  },
  {
    title: "9. Changes and contact",
    body: [
      "We may update this policy. The date at the top shows the latest version. For questions or requests, message the moderators in the StamUnity Discord server.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Privacy Policy", path: "/privacy" }])} />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="What the StamUnity website and Discord bot see, what they record, and the choices you have."
      />

      <Section labelledBy="privacy-title">
        <div className="mx-auto max-w-3xl">
          <h2 id="privacy-title" className="sr-only">
            Privacy Policy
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
            Questions? Reach the moderators on our{" "}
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
