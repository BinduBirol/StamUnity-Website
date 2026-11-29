import { CalendarDays, Hash, Megaphone, MessagesSquare, Volume2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getDiscordServerInfo, type DiscordChannelKind } from "@/lib/discord-server";
import { accentAt } from "@/lib/accent";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Panel } from "@/components/community/Panel";

const KIND_ICON: Record<DiscordChannelKind, LucideIcon> = {
  text: Hash,
  announcement: Megaphone,
  forum: MessagesSquare,
  voice: Volume2,
  stage: Volume2,
};

const KIND_LABEL: Record<DiscordChannelKind, string> = {
  text: "Text channel",
  announcement: "Announcements",
  forum: "Forum",
  voice: "Voice room",
  stage: "Stage",
};

const dateFormat = new Intl.DateTimeFormat("en", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});

/** "Sat, 6 Dec, 5:00 PM UTC" — always UTC, so it reads the same on the server and in every browser. */
function formatStart(iso: string): string {
  return `${dateFormat.format(new Date(iso))} UTC`;
}

/** Display name for a Discord channel or category: "voice-room" → "voice room". */
function prettyName(name: string): string {
  return name.replace(/[-_]+/g, " ").trim();
}

/**
 * Upcoming events and a guide to the channels everyone can see, read through the StamUnity bot.
 * Renders nothing when the bot isn't configured or Discord can't be reached, so the page never shows
 * an empty or broken section.
 */
export async function ServerGuideSection() {
  const info = await getDiscordServerInfo();
  if (!info || (info.events.length === 0 && info.groups.length === 0)) return null;

  const { events, groups } = info;

  return (
    <Section tone="muted" labelledBy="server-guide-title">
      <SectionHeading
        id="server-guide-title"
        eyebrow="Inside the server"
        title="What’s happening and where to find it"
        description="Upcoming events and the spaces open to everyone who joins. Private and moderator channels are never listed here."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <Panel
          title="Upcoming events"
          icon={CalendarDays}
          accent="amber"
          description="All times are shown in UTC."
          className="lg:col-span-2"
        >
          {events.length === 0 ? (
            <p className="text-sm text-muted">
              No events are scheduled right now. New ones appear here as soon as they’re added in Discord.
            </p>
          ) : (
            <ul className="space-y-5">
              {events.map((event) => (
                <li key={event.id} className="border-l-2 border-line pl-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold">{event.name}</h4>
                    {event.live && <Badge>Happening now</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    <time dateTime={event.startsAt}>{formatStart(event.startsAt)}</time>
                    {event.where ? ` · ${prettyName(event.where)}` : ""}
                  </p>
                  {event.description && <p className="mt-2 text-sm text-muted">{event.description}</p>}
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <div className="space-y-6 lg:col-span-3">
          {groups.map((group, index) => (
            <Panel
              key={group.name}
              title={prettyName(group.name)}
              icon={KIND_ICON[group.channels[0].kind]}
              accent={accentAt(index + 1)}
            >
              <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {group.channels.map((channel) => {
                  const Icon = KIND_ICON[channel.kind];
                  return (
                    <li key={channel.id} className="flex items-start gap-3">
                      <Icon
                        aria-hidden
                        className={cn("mt-0.5 size-4 shrink-0 text-muted")}
                        strokeWidth={1.75}
                      />
                      <div>
                        <p className="text-sm font-medium">
                          {prettyName(channel.name)}
                          <span className="sr-only"> ({KIND_LABEL[channel.kind]})</span>
                        </p>
                        {channel.topic && <p className="mt-0.5 text-sm text-muted">{channel.topic}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Panel>
          ))}
        </div>
      </div>
    </Section>
  );
}
