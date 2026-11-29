import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JoinButton } from "@/components/ui/JoinButton";
import { SpeakingIndicator } from "@/components/ui/SpeakingIndicator";
import { TypingBubble } from "@/components/ui/TypingBubble";
import { Waveform } from "@/components/ui/Waveform";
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

/** A live number, or an em dash when Discord could not be read (never an invented value). */
const fmt = (value: number | null) => (value === null ? "—" : value.toLocaleString("en"));

export async function Hero() {
  const { totalMembers, onlineMembers, inVoice } = await getDiscordLiveStats();
  const onlineActive = (onlineMembers ?? 0) > 0;
  const voiceCount = inVoice ?? 0;
  const voiceActive = voiceCount > 0;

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

          <CardLink
            label={`${fmt(onlineMembers)} online now`}
            className="accent-teal top-6 -left-3 animate-float px-3.5 py-2.5 sm:-left-8"
          >
            <div className="animate-fade-up" style={{ animationDelay: "0.5s" }}>
              <div className="flex items-center gap-4">
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-accent uppercase">
                  <span aria-hidden className="relative flex size-2">
                    {onlineActive && <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />}
                    <span className={`relative size-2 rounded-full bg-accent ${onlineActive ? "" : "opacity-40"}`} />
                  </span>
                  Online now
                </p>
                <TypingBubble className="ml-auto" active={onlineActive} />
              </div>
              <p className="mt-1.5 text-2xl leading-none font-extrabold tabular-nums">{fmt(onlineMembers)}</p>
            </div>
          </CardLink>

          <CardLink
            label={`${fmt(totalMembers)} members`}
            className="accent-blue top-[36%] -right-3 animate-float px-3.5 py-2.5 sm:-right-8"
            style={{ animationDelay: "-2.5s" }}
          >
            <div className="animate-fade-up flex items-center gap-2.5" style={{ animationDelay: "0.65s" }}>
              <span aria-hidden className="relative flex size-8 items-center justify-center">
                <span
                  className="absolute inset-0 animate-speak rounded-full bg-accent/30"
                  style={{ animationDuration: "3s" }}
                />
                <span className="relative flex size-8 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Users className="size-3.5" />
                </span>
              </span>
              <div>
                <p className="text-xl leading-none font-extrabold tabular-nums">{fmt(totalMembers)}</p>
                <p className="mt-1 text-[11px] font-bold tracking-wider text-muted uppercase">Members</p>
              </div>
            </div>
          </CardLink>

          <CardLink
            label={`${voiceCount} in voice`}
            className="accent-violet -right-3 bottom-8 animate-float px-3.5 py-2.5 sm:-right-6"
            style={{ animationDelay: "-5s" }}
          >
            <div className="animate-fade-up flex items-center gap-2.5" style={{ animationDelay: "0.8s" }}>
              <SpeakingIndicator compact active={voiceActive} />
              <div>
                <p className="text-xl leading-none font-extrabold tabular-nums">{voiceCount.toLocaleString("en")}</p>
                <p className="mt-1 text-[11px] font-bold tracking-wider text-muted uppercase">In voice</p>
              </div>
              <Waveform className="ml-1" active={voiceActive} />
            </div>
          </CardLink>
        </div>
      </Container>
    </section>
  );
}
