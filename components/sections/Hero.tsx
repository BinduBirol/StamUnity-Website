import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JoinButton } from "@/components/ui/JoinButton";
import { SpeakingIndicator } from "@/components/ui/SpeakingIndicator";
import { Waveform } from "@/components/ui/Waveform";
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

export async function Hero() {
  const { totalMembers, onlineMembers, inVoice } = await getDiscordLiveStats();
  const onlineActive = (onlineMembers ?? 0) > 0;
  /** Card width follows its text, so scale the bar count to the text: ~112px of label + ~11px per digit. */
  const waveBars = Math.max(10, Math.round((112 + 11 * String(onlineMembers ?? 0).length) / 6));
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
          <div className="relative flex aspect-square items-center justify-center rounded-[2rem] border border-line bg-surface p-10 shadow-xl shadow-brand-900/5 sm:p-14 dark:shadow-none">
            {/* Soft glow in the logo colours behind the mark. */}
            <div
              aria-hidden
              className="absolute inset-6 rounded-full opacity-60 blur-3xl dark:opacity-40"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgb(63 141 223 / 0.35), transparent 60%), radial-gradient(circle at 75% 70%, rgb(113 105 217 / 0.3), transparent 60%), radial-gradient(circle at 70% 25%, rgb(53 185 189 / 0.28), transparent 55%)",
              }}
            />
            <div className="animate-spin-slow relative w-full" style={{ transformOrigin: "50.5% 51%" }}>
              <Image
                src="/logo-mark.png"
                alt="StamUnity logo: five colourful figures in a circle shaped like a speech bubble"
                width={768}
                height={768}
                priority
                sizes="(min-width: 1024px) 480px, 90vw"
                className="h-auto w-full"
              />
            </div>
          </div>

          {onlineMembers !== null && (
            <CardLink
              label={`${onlineMembers.toLocaleString("en")} active now`}
              className="top-6 -left-3 animate-float p-4 sm:-left-8"
            >
              <p className="flex items-center gap-2 text-lg font-bold whitespace-nowrap">
                {onlineActive && (
                  <span aria-hidden className="relative flex size-2.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-teal-500/60" />
                    <span className="relative size-2.5 rounded-full bg-teal-500" />
                  </span>
                )}
                {onlineMembers.toLocaleString("en")} active now
              </p>
              <Waveform fill bars={waveBars} className="mt-3" active={onlineActive} />
            </CardLink>
          )}

          {voiceActive && (
            <CardLink
              label={`${voiceCount} in voice`}
              className="accent-violet top-10 -right-3 flex animate-float items-center gap-3 px-4 py-3 sm:-right-6"
              style={{ animationDelay: "-3s" }}
            >
              <SpeakingIndicator active />
              <div>
                <p className="text-base leading-tight font-bold">{voiceCount.toLocaleString("en")} in voice</p>
                <p className="text-xs text-muted">talking now</p>
              </div>
            </CardLink>
          )}

          <CardLink
            label={totalMembers === null ? "Join the community" : `${totalMembers.toLocaleString("en")} members`}
            className="accent-teal -right-3 bottom-8 flex items-center gap-3 px-4 py-3 sm:-right-6"
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Users aria-hidden className="size-4" />
            </span>
            <p className="text-base font-bold">
              {totalMembers === null ? "Take your time." : `${totalMembers.toLocaleString("en")} members`}
            </p>
          </CardLink>
        </div>
      </Container>
    </section>
  );
}
