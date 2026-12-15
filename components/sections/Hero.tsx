import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JoinButton } from "@/components/ui/JoinButton";
import { HeroLogoStage } from "@/components/sections/HeroLogoStage";
import { HeroLiveChat } from "@/components/sections/HeroLiveChat";
import { HeroStatCards } from "@/components/sections/HeroStatCards";
import { getDiscordLiveStats } from "@/lib/discord";
import { loadDiscordActivity } from "@/lib/discord-activity";
import { siteConfig } from "@/lib/site";

export async function Hero() {
  const [stats, activity] = await Promise.all([getDiscordLiveStats(), loadDiscordActivity()]);

  return (
    <section aria-labelledby="hero-title" className="bg-wash relative overflow-hidden">
      <Container className="grid items-center gap-14 py-12 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
        <div className="animate-fade-up">
          <Badge>Global · Multilingual · Hosted on Discord</Badge>

          <h1 id="hero-title" className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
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

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            A global community where people who stutter can connect, practise speaking, share
            experiences and grow together — without pressure to speak perfectly.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <JoinButton />
            <ButtonLink
              href="/activities"
              variant="secondary"
              icon={<ArrowRight aria-hidden className="size-4" />}
            >
              Explore Activities
            </ButtonLink>
          </div>

          <HeroLiveChat initial={activity} />
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <HeroLogoStage />

          <HeroStatCards initial={stats} />
        </div>
      </Container>
    </section>
  );
}
