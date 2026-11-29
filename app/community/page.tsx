import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { CommunityDashboard } from "@/components/community/CommunityDashboard";
import { DashboardSkeleton } from "@/components/community/DashboardStates";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";

export const metadata = buildMetadata({
  title: "Community Dashboard",
  description:
    "Live numbers from the StamUnity Discord community — members and who is in voice right now — with growth, activity and events coming soon.",
  path: "/community",
});

export default function CommunityPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Community", path: "/community" }])} />
      <PageHero
        eyebrow="Community"
        title="Our community, at a glance"
        description="Real-time numbers from our Discord server. Member and voice-room counts are live now; the other panels are coming soon."
      />

      <Section labelledBy="dashboard-title">
        <SectionHeading
          id="dashboard-title"
          eyebrow="Dashboard"
          title="Live from Discord"
          description="Member and voice-room numbers update automatically. Growth, activity, practice sessions and upcoming events will appear here once they’re connected."
        />
        <div className="mt-12">
          <Suspense fallback={<DashboardSkeleton />}>
            <CommunityDashboard />
          </Suspense>
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
