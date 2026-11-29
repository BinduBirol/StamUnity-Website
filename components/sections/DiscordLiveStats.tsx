import { accentAt, accentClass } from "@/lib/accent";
import { getDiscordLiveStats } from "@/lib/discord";

function display(value: number | null): string {
  return value === null ? "—" : value.toLocaleString("en");
}

/** Live member, online and voice numbers straight from Discord. Aggregates only — no names. */
export async function DiscordLiveStats() {
  const stats = await getDiscordLiveStats();

  const items = [
    { label: "Members", value: stats.totalMembers },
    { label: "Online now", value: stats.onlineMembers },
    { label: "In voice now", value: stats.inVoice },
  ];

  return (
    <>
      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        {items.map((item, index) => (
          <div
            key={item.label}
            className={`${accentClass(accentAt(index))} rounded-2xl border border-line bg-surface p-4`}
          >
            <dt className="flex items-center gap-2 text-xs font-medium text-muted">
              <span className="size-2 rounded-full bg-accent" />
              {item.label}
            </dt>
            <dd className="mt-1 text-3xl font-bold">{display(item.value)}</dd>
          </div>
        ))}
      </dl>

      {stats.voiceChannels.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Voice channels in use">
          {stats.voiceChannels.map((channel) => (
            <li
              key={channel.name}
              className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted"
            >
              {channel.name} · {channel.count}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
