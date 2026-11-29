"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Activity, Mic, Users } from "lucide-react";
import { loadDiscordLiveStats, type DiscordLiveStats } from "@/lib/discord";
import { siteConfig } from "@/lib/site";

const POLL_MS = 30_000;

const cardLink =
  "group absolute rounded-2xl border border-line bg-surface shadow-lg shadow-brand-900/10 transition-shadow hover:shadow-xl hover:shadow-brand-900/20 focus-visible:rounded-2xl dark:shadow-none";

function CardLink({ label, className, style, children }: { label: string; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <a
      href={siteConfig.discordInviteUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens the StamUnity Discord invite in a new tab)`}
      className={`${cardLink} ${className ?? ""}`}
      style={style}
    >
      {children}
    </a>
  );
}

interface StatCardProps {
  /** Accessible name, e.g. "15 online now". */
  ariaLabel: string;
  icon: ReactNode;
  value: string;
  caption: string;
  /** How the icon moves: a heartbeat, an expanding ring, or a slow breathe. */
  motion: "beat" | "ring" | "breathe";
  /** Icon only moves while there is something live to show. */
  active: boolean;
  /** Position + accent classes, e.g. "accent-teal top-6 -left-3". */
  className: string;
  floatDelay: string;
}

/** One compact live-stat card: icon in a soft circle, the number, and a small label. */
function StatCard({ ariaLabel, icon, value, caption, motion, active, className, floatDelay }: StatCardProps) {
  return (
    <CardLink
      label={ariaLabel}
      className={`animate-float px-3.5 py-2.5 ${className}`}
      style={{ animationDelay: floatDelay }}
    >
      <div className="flex items-center gap-2.5">
        <span aria-hidden className="relative flex size-8 shrink-0 items-center justify-center">
          {active && motion === "ring" && <span className="absolute inset-0 animate-ring rounded-full bg-accent/40" />}
          <span
            className={`relative flex size-8 items-center justify-center rounded-full bg-accent-soft text-accent ${
              active && motion === "beat" ? "animate-beat" : active && motion === "breathe" ? "animate-breathe" : ""
            }`}
          >
            {icon}
          </span>
        </span>
        <div>
          <p className="text-xl leading-none font-extrabold tabular-nums">{value}</p>
          <p className="mt-1 text-[11px] font-bold tracking-wider text-muted uppercase">{caption}</p>
        </div>
      </div>
    </CardLink>
  );
}

/** A live number, or an em dash when Discord could not be read (never an invented value). */
const fmt = (value: number | null) => (value === null ? "—" : value.toLocaleString("en"));

/**
 * Asks the site's own API first. If that cannot read Discord (for example the host is blocked),
 * the visitor's browser asks Discord directly. Returns `null` when neither works.
 */
async function fetchStats(): Promise<DiscordLiveStats | null> {
  try {
    const response = await fetch("/api/discord-stats", { cache: "no-store" });
    if (response.ok) {
      const stats = (await response.json()) as DiscordLiveStats;
      if (stats.totalMembers !== null) return stats;
    }
  } catch {
    // fall through to the direct read
  }
  const direct = await loadDiscordLiveStats(siteConfig.discordInviteUrl);
  return direct.totalMembers !== null ? direct : null;
}

/** The three floating stat cards. Start from the server-rendered numbers, then refresh every 30 seconds. */
export function HeroStatCards({ initial }: { initial: DiscordLiveStats }) {
  const [stats, setStats] = useState(initial);

  useEffect(() => {
    let cancelled = false;

    async function refresh() {
      const next = await fetchStats();
      if (next && !cancelled) setStats(next); // keep the last good numbers if a refresh fails
    }

    void refresh();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh();
    }, POLL_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const { totalMembers, onlineMembers, inVoice } = stats;
  const voiceCount = inVoice ?? 0;

  return (
    <>
      <StatCard
        ariaLabel={`${fmt(onlineMembers)} online now`}
        icon={<Activity className="size-3.5" />}
        value={fmt(onlineMembers)}
        caption="Online now"
        motion="beat"
        active={(onlineMembers ?? 0) > 0}
        className="accent-teal top-6 -left-3 sm:-left-8"
        floatDelay="0s"
      />
      <StatCard
        ariaLabel={`${fmt(totalMembers)} members`}
        icon={<Users className="size-3.5" />}
        value={fmt(totalMembers)}
        caption="Members"
        motion="breathe"
        active={totalMembers !== null}
        className="accent-blue top-[36%] -right-3 sm:-right-8"
        floatDelay="-2.5s"
      />
      <StatCard
        ariaLabel={`${voiceCount} practicing`}
        icon={<Mic className="size-3.5" />}
        value={voiceCount.toLocaleString("en")}
        caption="Practicing"
        motion="ring"
        active={voiceCount > 0}
        className="accent-violet bottom-8 -right-3 sm:-right-6"
        floatDelay="-5s"
      />
    </>
  );
}
