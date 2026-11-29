import { Mic, Users } from "lucide-react";
import { getDiscordLiveStats } from "@/lib/discord";
import { formatNumber } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { Waveform } from "@/components/ui/Waveform";
import { Panel } from "@/components/community/Panel";

const liveBadge = (
  <Badge>
    <span aria-hidden className="size-1.5 rounded-full bg-teal-500" />
    Live
  </Badge>
);

/**
 * Real numbers straight from Discord (public invite endpoint + server widget).
 * Aggregates only — no member names. Renders <li> items for the dashboard grid.
 */
export async function LiveDiscordPanels() {
  const { totalMembers, onlineMembers, inVoice, voiceChannels } = await getDiscordLiveStats();
  const voiceActive = (inVoice ?? 0) > 0;

  return (
    <>
      <li>
        <Panel title="Total members" icon={Users} accent="blue" badge={liveBadge} className="h-full">
          <p className="text-4xl font-bold tracking-tight">
            {totalMembers === null ? "—" : formatNumber(totalMembers)}
          </p>
          <p className="mt-1 text-sm text-muted">
            {onlineMembers === null
              ? "people in the community"
              : `people in the community · ${formatNumber(onlineMembers)} online now`}
          </p>
        </Panel>
      </li>

      <li>
        <Panel title="Voice rooms right now" icon={Mic} accent="violet" badge={liveBadge} className="h-full">
          {inVoice === null ? (
            <p className="text-sm text-muted">Voice status isn’t available right now. Check back soon.</p>
          ) : (
            <>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-4xl font-bold tracking-tight">{formatNumber(inVoice)}</p>
                  <p className="mt-1 text-sm text-muted">
                    {voiceActive ? "talking together now" : "No one is in a voice room right now"}
                  </p>
                </div>
                <Waveform active={voiceActive} />
              </div>
              {voiceActive && (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Voice rooms in use">
                  {voiceChannels.map((channel) => (
                    <li
                      key={channel.name}
                      className="rounded-full border border-line bg-surface-muted px-3 py-1 text-xs font-medium text-muted"
                    >
                      {channel.name} · {channel.count}
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </Panel>
      </li>
    </>
  );
}
