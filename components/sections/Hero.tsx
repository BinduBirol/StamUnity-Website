import Image from "next/image";
import { ArrowRight, Users } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JoinButton } from "@/components/ui/JoinButton";
import { SpeakingIndicator } from "@/components/ui/SpeakingIndicator";
import { Waveform } from "@/components/ui/Waveform";
import { getDiscordLiveStats } from "@/lib/discord";

export async function Hero() {
  const { totalMembers, onlineMembers, inVoice } = await getDiscordLiveStats();
  const onlineActive = (onlineMembers ?? 0) > 0;
  const voiceActive = (inVoice ?? 0) > 0;

  return (
    <section aria-labelledby="hero-title" className="bg-wash relative overflow-hidden">
      <Container className="grid items-center gap-14 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div className="animate-fade-up">
          <Badge>Global · Multilingual · Hosted on Discord</Badge>

          <h1 id="hero-title" className="mt-6 text-5xl font-extrabold sm:text-6xl lg:text-7xl">
            <span className="block">Your Voice.</span>
            <span className="text-gradient block">Your Pace.</span>
            <span className="block">Your Community.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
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

          <p className="mt-6 text-sm text-muted">
            Listening is always welcome — join with your microphone off if you like.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative flex aspect-square items-center justify-center rounded-[2rem] border border-line bg-surface p-10 shadow-xl shadow-brand-900/5 sm:p-14 dark:shadow-none">
            <Image
              src="/logo-mark.png"
              alt="StamUnity logo: five colourful figures in a circle around a speech bubble"
              width={512}
              height={512}
              priority
              className="h-auto w-full"
            />
          </div>

          <div className="absolute top-6 -left-3 animate-float rounded-2xl border border-line bg-surface p-4 shadow-lg shadow-brand-900/10 sm:-left-8 dark:shadow-none">
            <p className="text-xs font-semibold text-muted">Voice room</p>
            <p className="mt-0.5 text-sm font-semibold">Open conversation</p>
            {onlineMembers !== null && (
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-muted">
                {onlineActive && <span aria-hidden className="size-2 rounded-full bg-teal-500" />}
                {onlineMembers.toLocaleString("en")} online
              </p>
            )}
            <Waveform className="mt-3" active={onlineActive} />
          </div>

          {inVoice !== null && (
            <div
              className="accent-violet absolute top-10 -right-3 flex animate-float items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lg shadow-brand-900/10 sm:-right-6 dark:shadow-none"
              style={{ animationDelay: "-3s" }}
            >
              <SpeakingIndicator active={voiceActive} />
              <div>
                <p className="text-base leading-tight font-bold">{inVoice.toLocaleString("en")} in voice</p>
                <p className="text-xs text-muted">{voiceActive ? "talking now" : "rooms are quiet"}</p>
              </div>
            </div>
          )}

          <div className="accent-teal absolute -right-3 bottom-8 flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lg shadow-brand-900/10 sm:-right-6 dark:shadow-none">
            <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Users aria-hidden className="size-4" />
            </span>
            <p className="text-base font-bold">
              {totalMembers === null ? "Take your time." : `${totalMembers.toLocaleString("en")} members`}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
