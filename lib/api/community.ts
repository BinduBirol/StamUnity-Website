import type { CommunityStats, CommunityStatsResult } from "@/types/community";
import { ApiNotConfiguredError, apiFetch } from "@/lib/api/client";

/**
 * Placeholder endpoint path — update to match the Cloudflare Worker route once it exists.
 */
const STATS_ENDPOINT = "/v1/stats";

/**
 * Single entry point the dashboard uses to load community statistics.
 * It never throws: callers get an explicit `status` and render the matching state.
 *
 * Until NEXT_PUBLIC_COMMUNITY_API_URL is set this returns { status: "not-configured" },
 * so no request is made and no data is ever invented.
 */
export async function getCommunityStats(): Promise<CommunityStatsResult> {
  try {
    const data = await apiFetch<CommunityStats>(STATS_ENDPOINT);
    return { status: "ok", data };
  } catch (error) {
    if (error instanceof ApiNotConfiguredError) return { status: "not-configured" };
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Something went wrong loading community statistics.",
    };
  }
}
