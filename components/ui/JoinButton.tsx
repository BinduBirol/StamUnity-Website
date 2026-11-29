import { siteConfig } from "@/lib/site";
import { ButtonLink, type ButtonLinkProps } from "@/components/ui/Button";
import { DiscordIcon } from "@/components/ui/DiscordIcon";

type JoinButtonProps = Omit<ButtonLinkProps, "href">;

/** The primary call to action — always points at the configured Discord invite. */
export function JoinButton({ children = "Join StamUnity", ...props }: JoinButtonProps) {
  return (
    <ButtonLink href={siteConfig.discordInviteUrl} {...props}>
      <DiscordIcon className="size-5" />
      {children}
    </ButtonLink>
  );
}
