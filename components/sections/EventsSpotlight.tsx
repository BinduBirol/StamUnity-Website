import { ArrowRight, CalendarDays, Clock, MapPin, PartyPopper, Sparkles } from "lucide-react";
import { getDiscordServerInfo, type DiscordEvent } from "@/lib/discord-server";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";

const MAX_SMALL_EVENTS = 4;

const monthFmt = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const dayFmt = new Intl.DateTimeFormat("en", { day: "numeric", timeZone: "UTC" });
const weekdayFmt = new Intl.DateTimeFormat("en", { weekday: "long", timeZone: "UTC" });
const timeFmt = new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });

/** Always UTC, so the server and every browser render identical text. */
function parts(iso: string) {
  const date = new Date(iso);
  return {
    month: monthFmt.format(date),
    day: dayFmt.format(date),
    weekday: weekdayFmt.format(date),
    time: `${timeFmt.format(date)} UTC`,
  };
}

/** Discord channel names look like "voice-room"; show "voice room". */
function prettyName(name: string): string {
  return name.replace(/[-_]+/g, " ").trim();
}

/** Decorative confetti. Purely visual, hidden from assistive tech. */
const CONFETTI: { className: string; delay: string }[] = [
  { className: "left-[6%] top-[12%] size-2.5 rounded-full bg-amber-500", delay: "0s" },
  { className: "left-[18%] top-[78%] size-2 rotate-12 rounded-sm bg-coral-500", delay: "1.2s" },
  { className: "left-[42%] top-[8%] size-2 rotate-45 rounded-sm bg-teal-500", delay: "2.1s" },
  { className: "right-[30%] top-[14%] size-3 rounded-full bg-coral-500/80", delay: "0.6s" },
  { className: "right-[8%] top-[24%] size-2 rotate-12 rounded-sm bg-amber-500", delay: "1.8s" },
  { className: "right-[14%] top-[82%] size-2.5 rounded-full bg-teal-500", delay: "0.9s" },
  { className: "right-[42%] top-[88%] size-2 -rotate-12 rounded-sm bg-violet-500", delay: "2.6s" },
];

function Confetti() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {CONFETTI.map((piece, index) => (
        <span
          key={index}
          className={cn("absolute animate-float opacity-80", piece.className)}
          style={{ animationDelay: piece.delay }}
        />
      ))}
    </div>
  );
}


function CompactDate({ iso }: { iso: string }) {
  const { month, day } = parts(iso);

  return (
    <div className="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl bg-accent-soft">
      <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
        {month}
      </span>
      <span className="text-xl font-bold leading-tight text-foreground">
        {day}
      </span>
    </div>
  );
}

function EventRow({ event }: { event: DiscordEvent }) {
  const { weekday, time } = parts(event.startsAt);

  return (
    <li className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3 transition-colors hover:bg-surface-secondary">
      <CompactDate iso={event.startsAt} />

      <div className="min-w-0 flex-1">
        <h4 className="truncate text-sm font-semibold">{event.name}</h4>
        <p className="mt-1 text-xs text-muted">
          {weekday} · {time}
          {event.where && ` · ${prettyName(event.where)}`}
        </p>
      </div>

      {event.live && (
        <span className="shrink-0 rounded-full bg-green-500/10 px-2 py-1 text-[10px] font-semibold text-green-600">
          Live
        </span>
      )}
    </li>
  );
}

function FeaturedEvent({ event }: { event: DiscordEvent }) {
  const { weekday, time } = parts(event.startsAt);

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center">
      <CompactDate iso={event.startsAt} />

      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-accent">
            {event.live ? "Happening now" : "Next event"}
          </span>
          {event.live && (
            <span className="size-2 animate-pulse rounded-full bg-green-500" />
          )}
        </div>

        <h3 className="text-base font-bold">{event.name}</h3>

        <p className="mt-1 text-xs text-muted">
          {weekday} · {time}
          {event.where && ` · ${prettyName(event.where)}`}
        </p>

        {event.description && (
          <p className="mt-2 line-clamp-2 text-sm text-muted">
            {event.description}
          </p>
        )}
      </div>

      <ButtonLink
        href={siteConfig.discordInviteUrl}
        variant="secondary"
        size="md"
        icon={<ArrowRight aria-hidden className="size-4" />}
      >
        {event.live ? "Join now" : "Join us"}
      </ButtonLink>
    </article>
  );
}

export async function EventsSpotlight() {
  const info = await getDiscordServerInfo();
  const events = info?.events ?? [];

  if (events.length === 0) return null;

  const [next, ...rest] = events;
  const others = rest.slice(0, MAX_SMALL_EVENTS);

  return (
    <Section
      id="events"
      labelledBy="events-title"
      className="bg-wash"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionHeading
          id="events-title"
          eyebrow="Community"
          title="Upcoming events"
          description="Practice, connect and spend time together. Everyone is welcome."
        />

        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <CalendarDays className="size-4" />
          All times UTC
        </span>
      </div>

      <div className="mt-6 space-y-3">
        <FeaturedEvent event={next} />

        {others.length > 0 && (
          <div className="space-y-2">
            {others.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-4">
        <ButtonLink
          href="/community"
          variant="ghost"
          size="md"
          icon={<ArrowRight aria-hidden className="size-4" />}
        >
          View all community events
        </ButtonLink>
      </div>
    </Section>
  );
}