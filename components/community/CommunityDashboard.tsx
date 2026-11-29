import { getCommunityStats } from "@/lib/api/community";
import { DashboardError } from "@/components/community/DashboardStates";
import { LiveDiscordPanels } from "@/components/community/LiveDiscordPanels";
import { DashboardPlaceholder } from "@/components/community/DashboardPlaceholder";
import { StatsView } from "@/components/community/StatsView";

/**
 * Async Server Component. One data-fetching call, three explicit states:
 *  - ok             → live statistics
 *  - error          → error state
 *  - not-configured → live Discord panels (members, voice) + "coming soon" for the rest
 */
export async function CommunityDashboard() {
  const result = await getCommunityStats();

  switch (result.status) {
    case "ok":
      return <StatsView data={result.data} />;
    case "error":
      return <DashboardError message={result.message} />;
    default:
      return (
        <DashboardPlaceholder exclude={["members", "voice"]}>
          <LiveDiscordPanels />
        </DashboardPlaceholder>
      );
  }
}
