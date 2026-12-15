"use client";

import { useEffect, useState } from "react";
import type { DiscordActivity } from "@/lib/discord-activity";
import { siteConfig } from "@/lib/site";

const POLL_MS = 30_000;

function ago(iso: string, now: number): string {
  const minutes = Math.max(0, Math.round((now - Date.parse(iso)) / 60_000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

/**
 * A small "live from Discord" panel: the latest few messages from one public channel, so visitors
 * can see the community is active. Renders nothing when there is nothing real to show.
 */
export function HeroLiveChat({ initial }: { initial: DiscordActivity }) {
  const [activity, setActivity] = useState(initial);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let cancelled = false;

    async function refresh() {
      try {
        const response = await fetch("/api/discord-activity", { cache: "no-store" });
        if (!response.ok) return;
        const next = (await response.json()) as DiscordActivity;
        if (!cancelled && next.messages.length > 0) setActivity(next); // keep the last good messages
      } catch {
        // keep what we have
      }
      if (!cancelled) setNow(Date.now());
    }

    void refresh();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh();
    }, POLL_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  if (activity.messages.length === 0) return null;

  return (
    <a
      href={siteConfig.discordInviteUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Recent messages from the StamUnity Discord (opens the invite in a new tab)"
      className="animate-fade-up mt-8 block max-w-md rounded-2xl border border-line bg-surface p-3.5 shadow-sm transition-shadow hover:shadow-md"
      style={{ animationDelay: "0.5s" }}
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-muted">
        <span aria-hidden className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60 motion-reduce:hidden" />
          <span className="relative size-2 rounded-full bg-emerald-500" />
        </span>
        <span>Live from Discord{activity.channelName ? ` · #${activity.channelName}` : ""}</span>
      </div>

      <ul className="mt-2.5 space-y-2">
        {activity.messages.map((message) => (
          <li key={message.id} className="text-[13px] leading-snug">
            <span className="font-semibold text-fg">{message.author}</span>
            <span className="ml-1.5 text-[11px] text-muted">{ago(message.at, now)}</span>
            <p className="mt-0.5 line-clamp-2 text-muted">{message.text}</p>
          </li>
        ))}
      </ul>
    </a>
  );
}
