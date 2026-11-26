/**
 * Response contract for the future StamUnity community API
 * (Discord bot → Cloudflare Worker → D1 → this site).
 *
 * This is a *contract*, not data: nothing here is populated until the API exists.
 * Adjust the shapes when the Worker endpoints are designed — the dashboard components
 * only depend on these types.
 */

export interface TimeSeriesPoint {
  /** ISO 8601 date (YYYY-MM-DD). For monthly series, the first day of the month. */
  date: string;
  value: number;
}

export interface CommunityEvent {
  id: string;
  title: string;
  /** Free-form label, e.g. "Read-aloud", "Roleplay", "Hangout". */
  type: string;
  /** ISO 8601 timestamps. */
  startsAt: string;
  endsAt?: string;
  description?: string;
}

export interface ChannelParticipation {
  channel: string;
  minutes: number;
}

export interface CommunityStats {
  totalMembers: number;
  memberGrowth: TimeSeriesPoint[];
  dailyActivity: TimeSeriesPoint[];
  monthlyActivity: TimeSeriesPoint[];
  voiceParticipation: {
    totalMinutes: number;
    uniqueParticipants: number;
    byChannel: ChannelParticipation[];
  };
  practiceSessions: {
    total: number;
    last30Days: number;
    averageMinutes: number | null;
  };
  upcomingEvents: CommunityEvent[];
  /** ISO 8601 timestamp of when the API last refreshed these numbers. */
  updatedAt: string;
}

/** Discriminated result so the UI can render each state explicitly. */
export type CommunityStatsResult =
  | { status: "ok"; data: CommunityStats }
  | { status: "not-configured" }
  | { status: "error"; message: string };
