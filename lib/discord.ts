import { siteConfig } from "@/lib/site";

/**
 * Live Discord numbers from Discord's public, token-free endpoints.
 *
 * - Invite endpoint  → total members + members online
 * - Server widget    → who is in voice channels right now (must be enabled in
 *                      Discord: Server Settings → Integrations → Widget)
 *
 * Server-side only. Never throws; each field is `null` when it can't be read,
 * so the UI shows "—" instead of inventing a number.
 */

const DISCORD_API = "https://discord.com/api/v10";
/** Seconds Next.js caches each Discord response. Discord itself caches the widget for ~1 minute. */
const REVALIDATE_SECONDS = 30;
const TIMEOUT_MS = 6000;

export interface DiscordVoiceChannel {
  name: string;
  /** Number of people currently in the channel. Names are deliberately not exposed. */
  count: number;
}

export interface DiscordLiveStats {
  totalMembers: number | null;
  onlineMembers: number | null;
  /** `null` when the server widget is disabled or unreachable. */
  inVoice: number | null;
  voiceChannels: DiscordVoiceChannel[];
}

const EMPTY: DiscordLiveStats = {
  totalMembers: null,
  onlineMembers: null,
  inVoice: null,
  voiceChannels: [],
};

interface InviteResponse {
  approximate_member_count?: number;
  approximate_presence_count?: number;
  guild?: { id?: string };
  guild_id?: string;
}

interface WidgetResponse {
  channels?: { id: string; name: string; position: number }[];
  members?: { channel_id?: string | null }[];
}

function inviteCode(url: string): string | null {
  const match = url.match(/(?:discord\.gg|discord(?:app)?\.com\/invite)\/([A-Za-z0-9-]+)/);
  return match?.[1] ?? null;
}

async function getJson<T>(url: string, init: RequestInit = {}): Promise<T | null> {
  const label = url.split("?")[0];
  try {
    const response = await fetch(url, {
      ...init,
      headers: { Accept: "application/json", ...init.headers },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      console.error(`[discord] ${label} -> HTTP ${response.status}`);
      return null;
    }
    return (await response.json()) as T;
  } catch (error) {
    console.error(`[discord] ${label} failed:`, error instanceof Error ? error.message : error);
    return null;
  }
}

/**
 * Reads the live numbers from Discord. Safe to call on the server or in the browser; `init` lets the
 * caller add fetch options (server: cache hints and a User-Agent, which browsers do not allow).
 */
export async function loadDiscordLiveStats(inviteUrl: string, init: RequestInit = {}): Promise<DiscordLiveStats> {
  const code = inviteCode(inviteUrl);
  if (!code) return EMPTY;

  const invite = await getJson<InviteResponse>(`${DISCORD_API}/invites/${code}?with_counts=true`, init);
  if (!invite) return EMPTY;

  const stats: DiscordLiveStats = {
    ...EMPTY,
    totalMembers: invite.approximate_member_count ?? null,
    onlineMembers: invite.approximate_presence_count ?? null,
  };

  const guildId = invite.guild?.id ?? invite.guild_id;
  if (!guildId) return stats;

  const widget = await getJson<WidgetResponse>(`${DISCORD_API}/guilds/${guildId}/widget.json`, init);
  if (!widget) return stats; // widget disabled → voice stays null

  const names = new Map((widget.channels ?? []).map((channel) => [channel.id, channel.name]));
  const counts = new Map<string, number>();
  for (const member of widget.members ?? []) {
    if (!member.channel_id) continue; // online but not in voice
    counts.set(member.channel_id, (counts.get(member.channel_id) ?? 0) + 1);
  }

  const voiceChannels = [...counts].map(([id, count]) => ({ name: names.get(id) ?? "Voice", count }));
  return {
    ...stats,
    inVoice: voiceChannels.reduce((sum, channel) => sum + channel.count, 0),
    voiceChannels,
  };
}

/** Discord asks API clients to identify themselves; some hosts get blocked without it. Server only. */
export const SERVER_FETCH_INIT: RequestInit = {
  headers: { "User-Agent": `DiscordBot (${siteConfig.url}, 1.0)` },
};

/** Server-side read used when a page renders (cached for `REVALIDATE_SECONDS` where the host supports it). */
export function getDiscordLiveStats(): Promise<DiscordLiveStats> {
  return loadDiscordLiveStats(siteConfig.discordInviteUrl, {
    ...SERVER_FETCH_INIT,
    next: { revalidate: REVALIDATE_SECONDS },
  });
}
