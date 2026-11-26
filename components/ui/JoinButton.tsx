import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { ButtonLink, type ButtonLinkProps } from "@/components/ui/Button";

type JoinButtonProps = Omit<ButtonLinkProps, "href">;

/** The primary call to action — always points at the configured Discord invite. */
export function JoinButton({ children = "Join StamUnity", ...props }: JoinButtonProps) {
  return (
    <ButtonLink
      href={siteConfig.discordInviteUrl}
      icon={<ArrowUpRight aria-hidden className="size-4" />}
      {...props}
    >
      {children}
    </ButtonLink>
  );
}
