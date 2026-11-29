import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { DiscordPreview } from "@/components/sections/DiscordPreview";
import { DiscordLiveStats } from "@/components/sections/DiscordLiveStats";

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

      <DiscordLiveStats />

      <div className="mt-8">
        <ButtonLink href="/community" variant="secondary" icon={<ArrowRight aria-hidden className="size-4" />}>
          Visit the community page
        </ButtonLink>
      </div>
    </Section>
  );
}
