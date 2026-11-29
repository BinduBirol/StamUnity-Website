import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JoinButton } from "@/components/ui/JoinButton";
import { HeroLogoStage } from "@/components/sections/HeroLogoStage";
import { HeroStatCards } from "@/components/sections/HeroStatCards";
import { getDiscordLiveStats } from "@/lib/discord";
import { siteConfig } from "@/lib/site";

export async function Hero() {
  const stats = await getDiscordLiveStats();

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

          <HeroStatCards initial={stats} />
        </div>
      </Container>
    </section>
  );
}
