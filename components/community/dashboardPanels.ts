import type { Accent } from "@/lib/accent";
import { Activity, CalendarDays, Mic, Timer, TrendingUp, Users, type LucideIcon } from "lucide-react";

export interface DashboardPanelInfo {
  key: string;
  title: string;
  icon: LucideIcon;
  /** What this panel will show once the community API is connected. */
  description: string;
  accent: Accent;
}

/** Single source of truth for the six planned dashboard blocks. */
export const dashboardPanels: DashboardPanelInfo[] = [
  {
    key: "members",
    accent: "blue",
    title: "Total members",
    icon: Users,
    description: "How many people are part of the StamUnity server.",
  },
  {
    key: "growth",
    accent: "teal",
    title: "Member growth",
    icon: TrendingUp,
    description: "How the community has grown over time.",
  },
  {
    key: "activity",
    accent: "amber",
    title: "Daily & monthly activity",
    icon: Activity,
    description: "How active the community is day to day and month to month.",
  },
  {
    key: "voice",
    accent: "violet",
    title: "Voice channel participation",
    icon: Mic,
    description: "Time spent talking together in voice rooms.",
  },
  {
    key: "practice",
    accent: "coral",
    title: "Practice sessions",
    icon: Timer,
    description: "How many speaking-practice sessions members have completed.",
  },
  {
    key: "events",
    accent: "blue",
    title: "Community events",
    icon: CalendarDays,
    description: "Upcoming read-alouds, roleplays, hangouts and other events.",
  },
];
