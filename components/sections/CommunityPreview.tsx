import { ArrowRight } from "lucide-react";
import { accentAt, accentClass } from "@/lib/accent";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { DiscordPreview } from "@/components/sections/DiscordPreview";

const placeholderStats = ["Members", "Active this week", "Practice sessions"];

export function CommunityPreview() {
  return (
    <Section id="community-preview" labelledBy="community-preview-title">
      <SectionHeading
        id="community-preview-title"
        eyebrow="Community preview"
        title="A look inside the server"
        description="Welcome channels for newcomers, practice prompts and partners, voice rooms for every group size, and relaxed spaces to talk about anything."
      />

      <div className="mt-12">
        <DiscordPreview />
      </div>

      {/* Placeholders for future live data from the Discord bot. No numbers are shown. */}
      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        {placeholderStats.map((label, index) => (
          <div
            key={label}
            className={`${accentClass(accentAt(index))} rounded-2xl border border-dashed border-line p-4`}
          >
            <dt className="flex items-center gap-2 text-xs font-medium text-muted">
              <span className="size-2 rounded-full bg-accent" />
              {label}
            </dt>
            <dd className="mt-1 text-3xl font-bold text-muted/60">—</dd>
            <p className="mt-1 text-[11px] text-muted">Live data placeholder</p>
          </div>
        ))}
      </dl>

      <div className="mt-8">
        <ButtonLink href="/community" variant="secondary" icon={<ArrowRight aria-hidden className="size-4" />}>
          Visit the community page
        </ButtonLink>
      </div>
    </Section>
  );
}
