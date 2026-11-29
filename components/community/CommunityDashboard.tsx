import { getCommunityStats } from "@/lib/api/community";
import { DashboardError } from "@/components/community/DashboardStates";
import { LiveDiscordPanels } from "@/components/community/LiveDiscordPanels";
import { StatsView } from "@/components/community/StatsView";

/**
 * Async Server Component. One data-fetching call, three explicit states:
 *  - ok             → live statistics from the community API
 *  - error          → error state
 *  - not-configured → the two live Discord cards (members, voice). No placeholders:
 *                     growth and activity need stored history, so they stay hidden until an API exists.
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
        <ul className="grid gap-5 md:grid-cols-2">
          <LiveDiscordPanels />
        </ul>
      );
  }
}