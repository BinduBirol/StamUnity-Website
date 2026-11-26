 import type { CommunityStats } from "@/types/community";
import { formatCompact, formatDateTime, formatNumber } from "@/lib/format";
import { Panel } from "@/components/community/Panel";
import { TrendBars } from "@/components/community/TrendBars";
import { dashboardPanels } from "@/components/community/dashboardPanels";

const panelInfo = Object.fromEntries(dashboardPanels.map((panel) => [panel.key, panel]));

function BigNumber({ value, caption }: { value: string; caption: string }) {
  return (
    <div>
      <p className="text-4xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-sm text-muted">{caption}</p>
    </div>
  );
}

/** Renders live statistics once the community API returns data. Every value comes from `data`. */
export function StatsView({ data }: { data: CommunityStats }) {
  const { voiceParticipation, practiceSessions } = data;
  const maxChannelMinutes = Math.max(...voiceParticipation.byChannel.map((c) => c.minutes), 1);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Panel title={panelInfo.members.title} icon={panelInfo.members.icon} accent={panelInfo.members.accent}>
          <BigNumber value={formatNumber(data.totalMembers)} caption="people in the community" />
        </Panel>

        <Panel title={panelInfo.voice.title} icon={panelInfo.voice.icon} accent={panelInfo.voice.accent}>
          <div className="grid grid-cols-2 gap-4">
            <BigNumber value={formatCompact(voiceParticipation.totalMinutes)} caption="minutes in voice" />
            <BigNumber value={formatNumber(voiceParticipation.uniqueParticipants)} caption="participants" />
          </div>
          {voiceParticipation.byChannel.length > 0 && (
            <ul className="mt-6 space-y-3 text-sm">
              {voiceParticipation.byChannel.map((channel) => (
                <li key={channel.channel}>
                  <div className="flex justify-between">
                    <span>{channel.channel}</span>
                    <span className="text-muted">{formatCompact(channel.minutes)} min</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-surface-muted">
                    <div
                      className="h-full rounded-full bg-brand-500 dark:bg-brand-400"
                      style={{ width: `${(channel.minutes / maxChannelMinutes) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title={panelInfo.practice.title} icon={panelInfo.practice.icon} accent={panelInfo.practice.accent}>
          <div className="grid grid-cols-2 gap-4">
            <BigNumber value={formatNumber(practiceSessions.total)} caption="sessions in total" />
            <BigNumber value={formatNumber(practiceSessions.last30Days)} caption="in the last 30 days" />
          </div>
          {practiceSessions.averageMinutes !== null && (
            <p className="mt-5 text-sm text-muted">
              Average session length: {formatNumber(practiceSessions.averageMinutes)} minutes
            </p>
          )}
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title={panelInfo.growth.title} icon={panelInfo.growth.icon} accent={panelInfo.growth.accent}>
          <TrendBars points={data.memberGrowth} label="Total members over time" />
        </Panel>

        <Panel title={panelInfo.activity.title} icon={panelInfo.activity.icon} accent={panelInfo.activity.accent}>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-medium">Daily</p>
              <TrendBars points={data.dailyActivity} label="Daily activity" />
            </div>
            <div>
              <p className="mb-2 text-sm font-medium">Monthly</p>
              <TrendBars points={data.monthlyActivity} label="Monthly activity" />
            </div>
          </div>
        </Panel>
      </div>

      <Panel title={panelInfo.events.title} icon={panelInfo.events.icon} accent={panelInfo.events.accent}>
        {data.upcomingEvents.length === 0 ? (
          <p className="text-sm text-muted">No upcoming events are scheduled right now.</p>
        ) : (
          <ul className="divide-y divide-line">
            {data.upcomingEvents.map((event) => (
              <li key={event.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
                <div>
                  <p className="font-medium">{event.title}</p>
                  {event.description && <p className="text-sm text-muted">{event.description}</p>}
                </div>
                <p className="text-sm text-muted">
                  {event.type} · <time dateTime={event.startsAt}>{formatDateTime(event.startsAt)}</time>
                </p>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <p className="text-xs text-muted">
        Last updated <time dateTime={data.updatedAt}>{formatDateTime(data.updatedAt)}</time>
      </p>
    </div>
  );
}
