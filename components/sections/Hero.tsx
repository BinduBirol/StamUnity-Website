import type { CSSProperties, ReactNode } from "react";
import { Activity, ArrowRight, Mic, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JoinButton } from "@/components/ui/JoinButton";
import { HeroLogoStage } from "@/components/sections/HeroLogoStage";
import { getDiscordLiveStats } from "@/lib/discord";
import { siteConfig } from "@/lib/site";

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

export async function Hero() {
  const { totalMembers, onlineMembers, inVoice } = await getDiscordLiveStats();
  const voiceCount = inVoice ?? 0;

  return (
    <section aria-labelledby="hero-title" className="bg-wash relative overflow-hidden">
      <Container className="grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div className="animate-fade-up">
          <Badge>Global · Multilingual · Hosted on Discord</Badge>

          <h1 id="hero-title" className="mt-6 text-6xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
            <span className="animate-fade-up block" style={{ animationDelay: "0.05s" }}>
              Stutter.
            </span>
            <span className="animate-fade-up text-gradient block pb-1" style={{ animationDelay: "0.2s" }}>
              Speak.
            </span>
            <span className="animate-fade-up text-gradient-warm block pb-1" style={{ animationDelay: "0.35s" }}>
              Connect.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            A global community where people who stutter can connect, practise speaking, share
            experiences and grow together — without pressure to speak perfectly.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <JoinButton size="lg" />
            <ButtonLink
              href="/activities"
              variant="secondary"
              size="lg"
              icon={<ArrowRight aria-hidden className="size-4" />}
            >
              Explore Activities
            </ButtonLink>
          </div>

          <ul className="mt-7 flex flex-wrap gap-2 text-sm text-muted">
            {["Listening is always welcome", "Join with your mic off if you like"].map((note) => (
              <li key={note} className="rounded-full border border-line bg-surface/70 px-3 py-1">
                {note}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <HeroLogoStage />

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
            ariaLabel={`${voiceCount} in voice`}
            icon={<Mic className="size-3.5" />}
            value={voiceCount.toLocaleString("en")}
            caption="In voice"
            motion="ring"
            active={voiceCount > 0}
            className="accent-violet bottom-8 -right-3 sm:-right-6"
            floatDelay="-5s"
          />
        </div>
      </Container>
    </section>
  );
}
