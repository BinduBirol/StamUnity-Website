import Link from "next/link";
import { mainNav, siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { JoinButton } from "@/components/ui/JoinButton";
import { Logo } from "@/components/layout/Logo";

const socials = [
  { label: "Facebook Group", href: siteConfig.social.fbgroup },
  { label: "Facebook Page", href: siteConfig.social.fbpage },
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "YouTube", href: siteConfig.social.youtube },
] as const;

const linkClass = "text-muted transition-colors hover:text-fg";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface-muted">
      <Container className="py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">
              A global, multilingual community where people who stutter and their supporters connect,
              practise speaking and understand each other — at their own pace.
            </p>
            <JoinButton className="mt-6" />
          </div>

          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore" className="font-sans text-sm font-semibold">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className={linkClass}>
                  Home
                </Link>
              </li>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-sm font-semibold">Connect</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.discordInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Discord server
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <Link href="/join" className={linkClass}>
                  What to expect
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold">Follow</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {socials.map(({ label, href }) => (
                <li key={label}>
                  {href.startsWith("http") ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="text-muted/70" title="Coming soon">
                      {label} <span className="text-xs">(coming soon)</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.{" "}
            <Link href="/terms" className="underline underline-offset-2 transition-colors hover:text-fg">
              Terms of Service
            </Link>{" "}
            <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-fg">
              Privacy Policy
            </Link>
          </p>
          <p className="max-w-lg">
            StamUnity is a peer community. It does not provide speech therapy or medical advice.
          </p>
        </div>
      </Container>
    </footer>
  );
}
