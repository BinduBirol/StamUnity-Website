import { siteConfig } from "@/lib/site";

/**
 * Richer Discord info (scheduled events + public channel guide) read through the StamUnity bot.
 *
 * Server-side only. Needs two environment variables, set as secrets, never committed:
 *   DISCORD_BOT_TOKEN  – the bot token
 *   DISCORD_GUILD_ID   – the server (guild) id
 *
 * Privacy rules baked in:
 *  - Only channels that @everyone can see are returned, so staff and private channels never leak.
 *  - NSFW channels are skipped.
 *  - No member names, messages or event creators are read or exposed.
 *
 * Never throws. Returns `null` when not configured or when Discord can't be reached, and the page
 * simply leaves the section out.
 */

const DISCORD_API = "https://discord.com/api/v10";
const REVALIDATE_SECONDS = 300;
const TIMEOUT_MS = 6000;
const VIEW_CHANNEL = BigInt(1) << BigInt(10);
const MAX_EVENTS = 6;
const MAX_TEXT = 180;

export type DiscordChannelKind = "text" | "announcement" | "forum" | "voice" | "stage";

export interface DiscordEvent {
  id: string;
  name: string;
  description: string | null;
  /** ISO timestamp. */
  startsAt: string;
  endsAt: string | null;
  /** Where it happens: a channel name or an external location. */
  where: string | null;
  live: boolean;
}

export interface DiscordChannelInfo {
  id: string;
  name: string;
  kind: DiscordChannelKind;
  topic: string | null;
}

export interface DiscordChannelGroup {
  name: string;
  channels: DiscordChannelInfo[];
}

export interface DiscordServerInfo {
  events: DiscordEvent[];
  groups: DiscordChannelGroup[];
}

interface RawOverwrite {
  id: string;
  type: number;
  allow: string;
  deny: string;
}

interface RawChannel {
  id: string;
  name: string;
  type: number;
  position: number;
  parent_id: string | null;
  topic?: string | null;
  nsfw?: boolean;
  permission_overwrites?: RawOverwrite[];
}

interface RawRole {
  id: string;
  permissions: string;
}

interface RawEvent {
  id: string;
  name: string;
  description?: string | null;
  scheduled_start_time: string;
  scheduled_end_time?: string | null;
  status: number;
  entity_type: number;
  channel_id?: string | null;
  entity_metadata?: { location?: string } | null;
}

const KIND_BY_TYPE: Record<number, DiscordChannelKind> = {
  0: "text",
  2: "voice",
  5: "announcement",
  13: "stage",
  15: "forum",
};

async function getJson<T>(path: string, token: string): Promise<T | null> {
  try {
    const response = await fetch(`${DISCORD_API}${path}`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bot ${token}`,
        "User-Agent": `DiscordBot (${siteConfig.url}, 1.0)`,
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) {
      // Log the route and status only. Never log headers or the token.
      console.error(`[discord-server] ${path.replace(/\d{6,}/g, ":id")} -> HTTP ${response.status}`);
      return null;
    }
    return (await response.json()) as T;
  } catch (error) {
    console.error("[discord-server] request failed:", error instanceof Error ? error.message : "unknown error");
    return null;
  }
}

function clean(text: string | null | undefined): string | null {
  const value = text?.replace(/\s+/g, " ").trim();
  if (!value) return null;
  return value.length > MAX_TEXT ? `${value.slice(0, MAX_TEXT - 1).trimEnd()}…` : value;
}

/** Can a normal member (@everyone) see this channel? Applies the category, then the channel overwrite. */
function everyoneCanView(
  guildId: string,
  channel: RawChannel,
  byId: Map<string, RawChannel>,
  basePermissions: bigint,
): boolean {
  let permissions = basePermissions;
  const apply = (source: RawChannel | undefined) => {
    const overwrite = source?.permission_overwrites?.find((item) => item.id === guildId && item.type === 0);
    if (!overwrite) return;
    permissions = (permissions & ~BigInt(overwrite.deny)) | BigInt(overwrite.allow);
  };
  if (channel.parent_id) apply(byId.get(channel.parent_id));
  apply(channel);
  return (permissions & VIEW_CHANNEL) !== BigInt(0);
}

export async function getDiscordServerInfo(): Promise<DiscordServerInfo | null> {
  const token = process.env.DISCORD_BOT_TOKEN;
  const guildId = process.env.DISCORD_GUILD_ID;
  if (!token || !guildId || !/^\d{17,20}$/.test(guildId)) return null;

  const [channels, roles, events] = await Promise.all([
    getJson<RawChannel[]>(`/guilds/${guildId}/channels`, token),
    getJson<RawRole[]>(`/guilds/${guildId}/roles`, token),
    getJson<RawEvent[]>(`/guilds/${guildId}/scheduled-events`, token),
  ]);
  if (!channels || !roles) return null;

  const everyoneRole = roles.find((role) => role.id === guildId);
  const basePermissions = BigInt(everyoneRole?.permissions ?? "0");
  const byId = new Map(channels.map((channel) => [channel.id, channel]));

  const publicIds = new Set(
    channels
      .filter((channel) => !channel.nsfw && everyoneCanView(guildId, channel, byId, basePermissions))
      .map((channel) => channel.id),
  );

  const categories = channels.filter((channel) => channel.type === 4 && publicIds.has(channel.id));
  const categoryName = new Map(categories.map((category) => [category.id, category.name]));

  const groups = new Map<string, { position: number; channels: DiscordChannelInfo[] }>();
  const sorted = [...channels].sort((a, b) => a.position - b.position);
  for (const channel of sorted) {
    const kind = KIND_BY_TYPE[channel.type];
    if (!kind || !publicIds.has(channel.id)) continue;
    const parent = channel.parent_id ? byId.get(channel.parent_id) : undefined;
    const name = (channel.parent_id && categoryName.get(channel.parent_id)) || "Channels";
    const group = groups.get(name) ?? { position: parent?.position ?? -1, channels: [] };
    group.channels.push({ id: channel.id, name: channel.name, kind, topic: clean(channel.topic) });
    groups.set(name, group);
  }

  const upcoming = (events ?? [])
    .filter((event) => event.status === 1 || event.status === 2)
    .filter((event) => !event.channel_id || publicIds.has(event.channel_id))
    .sort((a, b) => Date.parse(a.scheduled_start_time) - Date.parse(b.scheduled_start_time))
    .slice(0, MAX_EVENTS)
    .map<DiscordEvent>((event) => ({
      id: event.id,
      name: event.name,
      description: clean(event.description),
      startsAt: event.scheduled_start_time,
      endsAt: event.scheduled_end_time ?? null,
      where:
        event.entity_type === 3
          ? clean(event.entity_metadata?.location)
          : event.channel_id
            ? (byId.get(event.channel_id)?.name ?? null)
            : null,
      live: event.status === 2,
    }));

  return {
    events: upcoming,
    groups: [...groups]
      .sort(([, a], [, b]) => a.position - b.position)
      .map(([name, group]) => ({ name, channels: group.channels })),
  };
}

/**
 * Is this one channel visible to a normal member (@everyone) and not NSFW?
 * Used to make sure the homepage never shows messages from a private channel.
 */
export async function isChannelPublic(channelId: string): Promise<boolean> {
  const token = process.env.DISCORD_BOT_TOKEN;
  const guildId = process.env.DISCORD_GUILD_ID;
  if (!token || !guildId || !/^\d{17,20}$/.test(guildId)) return false;

  const [channels, roles] = await Promise.all([
    getJson<RawChannel[]>(`/guilds/${guildId}/channels`, token),
    getJson<RawRole[]>(`/guilds/${guildId}/roles`, token),
  ]);
  if (!channels || !roles) return false;

  const channel = channels.find((item) => item.id === channelId);
  if (!channel || channel.nsfw || KIND_BY_TYPE[channel.type] !== "text") return false;

  const everyoneRole = roles.find((role) => role.id === guildId);
  const byId = new Map(channels.map((item) => [item.id, item]));
  return everyoneCanView(guildId, channel, byId, BigInt(everyoneRole?.permissions ?? "0"));
}
