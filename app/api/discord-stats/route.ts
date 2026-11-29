import { SERVER_FETCH_INIT, loadDiscordLiveStats, type DiscordLiveStats } from "@/lib/discord";
import { siteConfig } from "@/lib/site";

/** Always run on request: the numbers must not be frozen at build time. */
export const dynamic = "force-dynamic";

const TTL_MS = 30_000;
/** After a failed read, wait a little before asking Discord again instead of hammering it. */
const RETRY_MS = 10_000;

let cached: { stats: DiscordLiveStats; expires: number } | null = null;

export async function GET() {
  const now = Date.now();
  if (!cached || now >= cached.expires) {
    const stats = await loadDiscordLiveStats(siteConfig.discordInviteUrl, SERVER_FETCH_INIT);
    cached = { stats, expires: now + (stats.totalMembers === null ? RETRY_MS : TTL_MS) };
  }
  return Response.json(cached.stats, {
    headers: { "Cache-Control": "public, max-age=15, s-maxage=30" },
  });
}
