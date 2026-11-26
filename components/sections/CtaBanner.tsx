import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { JoinButton } from "@/components/ui/JoinButton";
import { Waveform } from "@/components/ui/Waveform";

interface CtaBannerProps {
  title?: string;
  description?: string;
  /** Show the secondary "what to expect" link (hide it on /join itself). */
  showSecondary?: boolean;
}

export function CtaBanner({
  title = "Come as you are.",
  description = "Say hello, listen in, or jump straight into a conversation. Whatever your pace, there’s a place for you at StamUnity.",
  showSecondary = true,
}: CtaBannerProps) {
  return (
    <section aria-labelledby="cta-title" className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 px-7 py-14 text-center text-white sm:px-14 sm:py-20 dark:from-[#12204a] dark:via-[#1a3270] dark:to-[#24459a]">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-teal-500/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-violet-500/25 blur-3xl"
          />
          <div className="relative">
            <Waveform className="mx-auto mb-6 justify-center" />
            <h2 id="cta-title" className="text-4xl font-extrabold sm:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-brand-100/90">{description}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <JoinButton size="lg" variant="inverse" />
              {showSecondary && (
                <ButtonLink href="/join" size="lg" variant="ghost" className="text-white hover:bg-white/10">
                  What to expect
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
