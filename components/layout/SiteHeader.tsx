import { mainNav } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { JoinButton } from "@/components/ui/JoinButton";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-page/80 backdrop-blur-xl">
      <Container className="relative flex h-[4.25rem] items-center justify-between gap-4">
        <Logo />
        <DesktopNav items={mainNav} />
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* Wrapper handles visibility so the button's own display utilities can't override it. */}
          <div className="hidden lg:block">
            <JoinButton />
          </div>
          <MobileMenu items={mainNav} />
        </div>
      </Container>
    </header>
  );
}
