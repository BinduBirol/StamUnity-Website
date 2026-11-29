/**
 * Central site configuration. Everything configurable lives in env vars
 * (see .env.example) so nothing is hard-coded across components.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.stamunity.workers.dev";

export const siteConfig = {
  name: "StamUnity",
  tagline: "Your Voice. Your Pace. Your Community.",
  description:
    "StamUnity is a global online community for people who stutter and their supporters. Join voice chats, practise speaking, share experiences and grow together — without pressure to speak perfectly.",
  url: rawSiteUrl.replace(/\/+$/, ""),
  discordInviteUrl:
    process.env.NEXT_PUBLIC_DISCORD_INVITE_URL ?? "https://discord.gg/NBnm5cnU8K",
  communityApiUrl: process.env.NEXT_PUBLIC_COMMUNITY_API_URL ?? "",
  locale: "en",
  social: {
    // Placeholders — replace with real profile URLs when they exist.
    fbgroup: "https://www.facebook.com/groups/stamunity",
    fbpage: "https://www.facebook.com/StamUnity",
    instagram: "https://www.instagram.com/stamunity/",
    youtube: "https://www.youtube.com/@stamunity",
  },
} as const;

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Activities", href: "/activities" },
  { label: "Community", href: "/community" },
  { label: "Resources", href: "/resources" },
  { label: "Join", href: "/join" },
];
