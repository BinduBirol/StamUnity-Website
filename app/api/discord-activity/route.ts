import { loadDiscordActivity, type DiscordActivity } from "@/lib/discord-activity";

/** Always run on request: messages must not be frozen at build time. */
export const dynamic = "force-dynamic";

const TTL_MS = 20_000;

let cached: { data: DiscordActivity; expires: number } | null = null;

export async function GET() {
  const now = Date.now();
  if (!cached || now >= cached.expires) {
    cached = { data: await loadDiscordActivity(), expires: now + TTL_MS };
  }
  return Response.json(cached.data, {
    headers: { "Cache-Control": "public, max-age=10, s-maxage=20" },
  });
}
