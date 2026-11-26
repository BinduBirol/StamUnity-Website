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
  title: "Community Dashboard (Coming Soon)",
  description:
    "Live statistics from the StamUnity community — members, activity, voice participation and events — are coming soon.",
  path: "/community",
});

export default function CommunityPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Community", path: "/community" }])} />
      <PageHero
        eyebrow="Community"
        title="Our community, at a glance"
        description="Live statistics from our Discord community will appear here soon. Nothing below is real data yet — these are the panels it will fill."
      />

      <Section labelledBy="dashboard-title">
        <SectionHeading
          id="dashboard-title"
          eyebrow="Dashboard"
          title="What you’ll see here"
          description="Our Discord bot will send community activity to a secure API, and this page will display it: totals, growth, activity, voice participation, practice sessions and upcoming events."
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
