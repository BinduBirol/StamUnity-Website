import { isChannelPublic } from "@/lib/discord-server";
import { siteConfig } from "@/lib/site";

/**
 * Recent messages from ONE public Discord channel, so visitors can see the server is alive.
 *
 * Server-side only. Needs, as secrets (never committed):
 *   DISCORD_BOT_TOKEN           – the bot token
 *   DISCORD_GUILD_ID            – the server id
 *   DISCORD_ACTIVITY_CHANNEL_ID – the channel to show (must be visible to @everyone)
 *
 * (A webhook cannot be used here: webhooks can only post to a channel, not read from it.)
 *
 * Privacy rules baked in:
 *  - The channel is re-checked on every refresh: if it is not public, nothing is shown.
 *  - Only display names are shown: no avatars, user ids or links to profiles.
 *  - Bots, system messages, attachments-only and empty messages are skipped.
 *  - Mentions are turned into plain text, and long messages are shortened.
 *
 * Never throws. Returns `[]` when not configured or when Discord can't be reached.
 */

const DISCORD_API = "https://discord.com/api/v10";
const TIMEOUT_MS = 6000;
const FETCH_LIMIT = 25;
const MAX_MESSAGES = 4;
const MAX_TEXT = 140;

export interface DiscordActivityMessage {
  id: string;
  author: string;
  text: string;
  /** ISO timestamp. */
  at: string;
}

export interface DiscordActivity {
  channelName: string | null;
  messages: DiscordActivityMessage[];
}

interface RawUser {
  id: string;
  username: string;
  global_name?: string | null;
  bot?: boolean;
}

interface RawMessage {
  id: string;
  type: number;
  content: string;
  timestamp: string;
  author: RawUser;
  member?: { nick?: string | null };
  mentions?: Array<RawUser & { member?: { nick?: string | null } }>;
  webhook_id?: string;
}

export const EMPTY_ACTIVITY: DiscordActivity = { channelName: null, messages: [] };

async function getJson<T>(path: string, token: string): Promise<T | null> {
  try {
    const response = await fetch(`${DISCORD_API}${path}`, {
      headers: {
        Accept: "application/json",
        Authorization: `Bot ${token}`,
        "User-Agent": `DiscordBot (${siteConfig.url}, 1.0)`,
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error(`[discord-activity] ${path.replace(/\d{6,}/g, ":id")} -> HTTP ${response.status}`);
      return null;
    }
    return (await response.json()) as T;
  } catch (error) {
    console.error("[discord-activity] request failed:", error instanceof Error ? error.message : "unknown error");
    return null;
  }
}

const nameOf = (user: RawUser, nick?: string | null) => nick || user.global_name || user.username;

function toPlainText(message: RawMessage): string {
  let text = message.content;
  for (const mentioned of message.mentions ?? []) {
    const label = `@${nameOf(mentioned, mentioned.member?.nick)}`;
    text = text.replaceAll(`<@${mentioned.id}>`, label).replaceAll(`<@!${mentioned.id}>`, label);
  }
  text = text
    .replace(/<a?:(\w+):\d+>/g, "") // custom emoji
    .replace(/<@&\d+>/g, "@role")
    .replace(/<@!?\d+>/g, "@member")
    .replace(/<#\d+>/g, "#channel")
    .replace(/<t:\d+(?::[a-zA-Z])?>/g, "")
    .replace(/https?:\/\/\S+/g, "link")
    .replace(/\|\|[^|]*\|\|/g, "▮▮▮") // spoilers stay hidden
    .replace(/\s+/g, " ")
    .trim();
  return text.length > MAX_TEXT ? `${text.slice(0, MAX_TEXT - 1).trimEnd()}…` : text;
}

export async function loadDiscordActivity(): Promise<DiscordActivity> {
  const token = process.env.DISCORD_BOT_TOKEN;
  const channelId = process.env.DISCORD_ACTIVITY_CHANNEL_ID;
  if (!token || !channelId || !/^\d{17,20}$/.test(channelId)) return EMPTY_ACTIVITY;

  if (!(await isChannelPublic(channelId))) return EMPTY_ACTIVITY;

  const [channel, raw] = await Promise.all([
    getJson<{ name?: string }>(`/channels/${channelId}`, token),
    getJson<RawMessage[]>(`/channels/${channelId}/messages?limit=${FETCH_LIMIT}`, token),
  ]);
  if (!raw) return EMPTY_ACTIVITY;

  const messages = raw
    .filter((m) => (m.type === 0 || m.type === 19) && !m.author.bot && !m.webhook_id)
    .map<DiscordActivityMessage>((m) => ({
      id: m.id,
      author: nameOf(m.author, m.member?.nick),
      text: toPlainText(m),
      at: m.timestamp,
    }))
    .filter((m) => m.text.length > 0)
    .slice(0, MAX_MESSAGES)
    .reverse(); // oldest first, like a chat

  return { channelName: channel?.name ?? null, messages };
}
