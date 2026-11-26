"use client";

import Image from "next/image";
import {useState, type ReactNode} from "react";
import {
    ChevronDown,
    CornerUpRight,
    Hash,
    MessagesSquare,
    MicOff,
    Radio,
    Search,
    Send,
    Signal,
    Smile,
    Volume2,
    type LucideIcon,
} from "lucide-react";
import {cn} from "@/lib/cn";

/* -------------------------------------------------------------------------- */
/* Sidebar data — mirrors the real StamUnity server structure                 */
/* -------------------------------------------------------------------------- */

type ChannelKind = "text" | "forum" | "voice" | "stage";

/** Placeholder people shown inside a voice channel. */
interface Participant {
    name: string;
    color: string;
    speaking?: boolean;
    muted?: boolean;
}

interface Channel {
    name: string;
    kind: ChannelKind;
    emoji?: string;
    /** Voice/stage user limit, shown as a pill like in Discord. */
    limit?: number;
    /** People currently in the voice channel (placeholders, not real members). */
    members?: Participant[];
}

interface Category {
    name: string;
    emoji?: string;
    channels: Channel[];
}

const text = (emoji: string, name: string): Channel => ({name, kind: "text", emoji});
const voice = (emoji: string, name: string, limit: number, members?: Participant[]): Channel => ({
    name,
    kind: "voice",
    emoji,
    limit,
    members,
});

const lobbyMembers: Participant[] = [
    {name: "Alex", color: "#35b9bd", speaking: true},
    {name: "Sam", color: "#f7b955"},
    {name: "Riley", color: "#fd868c", muted: true},
    {name: "Jordan", color: "#9b8cf0"},
];

const duoMembers: Participant[] = [
    {name: "Taylor", color: "#6fd39b"},
    {name: "Morgan", color: "#629be8", speaking: true},
];

const categories: Category[] = [
    {
        name: "General",
        emoji: "",
        channels: [
            text("💬", "general"),
            text("📢", "introductions"),
            text("🌱", "progress"),
            text("💡", "share-and-discuss"),
            text("📚", "resources"),
        ],
    },
    {
        name: "Structured practice",
        emoji: "🎯",
        channels: [
            text("🤖", "bot-commands"),
            text("🤝", "find-practice-partner"),
            voice("🎯", "Practice lobby", 20, lobbyMembers),
            voice("👥", "Duo practice", 2, duoMembers),
            voice("🤳", "Self practice", 1),
            voice("📖", "Read aloud", 15),
        ],
    },
    {
        name: "Events",
        emoji: "🎉",
        channels: [
            text("🗓️", "event-updates"),
            text("🥳", "event-chat"),
            {name: "StamUnity Stage", kind: "stage", emoji: "🎪", limit: 30},
        ],
    },
];

const channelIcons: Record<ChannelKind, LucideIcon> = {
    text: Hash,
    forum: MessagesSquare,
    voice: Volume2,
    stage: Radio,
};

const pad = (n: number) => String(n).padStart(2, "0");

/* -------------------------------------------------------------------------- */
/* Views                                                                      */
/* -------------------------------------------------------------------------- */

type ViewId = "practice" | "welcome" | "progress" | "events";

function ChannelHeader({emoji, name, topic}: { emoji: string; name: string; topic?: string }) {
    return (
        <>
            <Hash aria-hidden className="size-5 shrink-0 text-[#80848e]"/>
            <span aria-hidden className="shrink-0">
        {emoji}
      </span>
            <span className="shrink-0 font-semibold text-[#f2f3f5]">{name}</span>
            {topic && (
                <>
                    <span aria-hidden className="hidden h-5 w-px bg-[#3f4147] md:block"/>
                    <span className="hidden truncate text-[13px] text-[#949ba4] md:block">{topic}</span>
                </>
            )}
        </>
    );
}

const views: Record<ViewId, { tab: string; sidebarActive: string; composer: string; header: ReactNode }> = {
    practice: {
        tab: "Practice prompts",
        sidebarActive: "bot-commands",
        composer: "Message 🤖 bot-commands",
        header: (
            <ChannelHeader
                emoji="🤖"
                name="bot-commands"
                topic="Type /practice to get a prompt, then take your turn. Tag @Open to Chat if you’d like a conversation."
            />
        ),
    },
    welcome: {
        tab: "Welcome",
        sidebarActive: "introductions",
        composer: "Message 📢 introductions",
        header: <ChannelHeader emoji="📢" name="introductions"/>,
    },
    progress: {
        tab: "Progress",
        sidebarActive: "progress",
        composer: "Message 🌱 progress",
        header: <ChannelHeader emoji="🌱" name="progress"/>,
    },
    events: {
        tab: "Events",
        sidebarActive: "event-updates",
        composer: "Message 🗓️ event-updates",
        header: <ChannelHeader emoji="🗓️" name="event-updates"/>,
    },
};

/* -------------------------------------------------------------------------- */
/* Small building blocks                                                      */

/* -------------------------------------------------------------------------- */

function Mention({children}: { children: ReactNode }) {
    return <span className="rounded bg-[#5865f2]/30 px-0.5 font-medium text-[#c9cdfb]">{children}</span>;
}

function Link({children}: { children: ReactNode }) {
    return <span className="rounded bg-[#5865f2]/25 px-1 text-[#c9cdfb]">{children}</span>;
}

function Tag({children}: { children: ReactNode }) {
    return <span className="rounded bg-[#1e1f22] px-1.5 py-0.5 text-[11px] text-[#b5bac1]">{children}</span>;
}

type ButtonTone = "primary" | "neutral" | "success";

function FakeButton({tone, children}: { tone: ButtonTone; children: ReactNode }) {
    return (
        <span
            aria-hidden
            className={cn(
                "rounded px-3 py-1.5 text-[13px] font-medium text-white",
                tone === "primary" && "bg-[#5865f2]",
                tone === "neutral" && "bg-[#4e5058]",
                tone === "success" && "bg-[#248046]",
            )}
        >
      {children}
    </span>
    );
}

function DateDivider({children, tone = "neutral"}: { children: ReactNode; tone?: "neutral" | "new" }) {
    return (
        <div
            role="separator"
            className={cn("flex items-center gap-3 text-[11px] font-semibold", tone === "new" ? "text-[#f23f42]" : "text-[#949ba4]")}
        >
            <span className={cn("h-px flex-1", tone === "new" ? "bg-[#f23f42]/70" : "bg-[#3f4147]")}/>
            {children}
            <span className={cn("h-px flex-1", tone === "new" ? "bg-[#f23f42]/70" : "bg-[#3f4147]")}/>
        </div>
    );
}

/** The small "Member used /command" line Discord shows above a slash-command reply. */
function UsedCommand({command}: { command: string }) {
    return (
        <p className="mb-0.5 flex items-center gap-1.5 pl-1 text-xs text-[#949ba4]">
            <CornerUpRight aria-hidden className="size-3.5 shrink-0 -scale-y-100"/>
            <span className="font-medium text-[#6fd39b]">Member</span>
            used
            <span className="rounded bg-[#5865f2]/30 px-1 font-medium text-[#c9cdfb]">{command}</span>
        </p>
    );
}

function Reactions({items}: { items: { emoji: string; count: number; active?: boolean }[] }) {
    return (
        <div className="mt-1.5 flex flex-wrap gap-1.5">
            {items.map(({emoji, count, active}) => (
                <span
                    key={emoji}
                    className={cn(
                        "flex items-center gap-1.5 rounded-lg border px-2 py-0.5 text-[13px]",
                        active ? "border-[#5865f2] bg-[#5865f2]/20 text-[#c9cdfb]" : "border-transparent bg-[#2b2d31] text-[#b5bac1]",
                    )}
                >
          <span aria-hidden>{emoji}</span>
                    {count}
        </span>
            ))}
            <span className="flex items-center rounded-lg bg-[#2b2d31] px-2 py-0.5 text-[#b5bac1]">
        <Smile aria-hidden className="size-4"/>
      </span>
        </div>
    );
}

function Embed({children, className}: { children: ReactNode; className?: string }) {
    return (
        <div className={cn("mt-1.5 max-w-[34rem] rounded border-l-4 border-[#1e1f22] bg-[#2b2d31] p-3", className)}>
            {children}
        </div>
    );
}

function BotMessage({
                        lead,
                        command,
                        time,
                        children,
                    }: {
    lead?: ReactNode;
    command?: string;
    time?: string;
    children?: ReactNode;
}) {
    return (
        <div>
            {command && <UsedCommand command={command}/>}
            <div className="flex gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
        <Image src="/logo-mark.png" alt="" width={28} height={28} className="size-7"/>
      </span>
                <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-x-2 text-[15px]">
                        <span className="font-medium text-[#fd868c]">StamUnity</span>
                        <span
                            className="rounded bg-[#5865f2] px-1 text-[10px] leading-4 font-semibold text-white">APP</span>
                        {time && <span className="text-xs text-[#949ba4]">{time}</span>}
                    </p>
                    {lead && <p className="text-[15px] text-[#dbdee1]">{lead}</p>}
                    {children}
                </div>
            </div>
        </div>
    );
}

function MemberMessage({
                           name = "Member",
                           color = "#35b9bd",
                           children,
                           reactions,
                       }: {
    name?: string;
    color?: string;
    children: ReactNode;
    reactions?: { emoji: string; count: number; active?: boolean }[];
}) {
    return (
        <div className="flex gap-3">
      <span
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-[#0f2b2d]"
          style={{backgroundColor: color}}
      >
        {name.charAt(0)}
      </span>
            <div className="min-w-0 flex-1">
                <p className="text-[15px] font-medium text-[#6fd39b]">{name}</p>
                <p className="whitespace-pre-line text-[15px] text-[#dbdee1]">{children}</p>
                {reactions && <Reactions items={reactions}/>}
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/* Message panes                                                              */

/* -------------------------------------------------------------------------- */

function WelcomePane() {
    return (
        <>
            <BotMessage lead={<Mention>@NewMember</Mention>}>
                <Embed>
                    <p className="text-[15px] font-bold text-[#f2f3f5]">Welcome! ❤️</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#dbdee1]">
                        This is a friendly, judgment-free community for people who stutter or stammer, anyone working on
                        their speaking skills, and those who want to support them.
                    </p>

                    <p className="mt-3.5 text-[13px] font-bold text-[#f2f3f5]">📜 First, start with:</p>
                    <p className="mt-1 text-[13px]">
                        <Link>📜 Server Guidelines</Link>
                    </p>

                    <p className="mt-3.5 text-[13px] font-bold text-[#f2f3f5]">👋 Then:</p>
                    <p className="mt-1 space-y-1 text-[13px]">
                        <Link># 📢 introductions</Link>
                        <br/>
                        <Link># 🌱 progress</Link>
                    </p>

                    <p className="mt-3.5 text-[13px] font-bold text-[#f2f3f5]">🗣️ Practice activities:</p>
                    <p className="mt-1 text-[13px]">
                        <Link># 🤖 bot-commands</Link>
                        <br/>
                        <Link># 🤝 find-practice-partner</Link>
                    </p>

                    <p className="mt-3.5 text-xs text-[#dbdee1]">
                        No pressure to speak. Take your time and enjoy being part of StamUnity! 🤗
                    </p>
                </Embed>
            </BotMessage>

            <MemberMessage reactions={[{emoji: "❤️", count: 1, active: true}]}>
                Welcome <Mention>@NewMember</Mention> 💐. I’m really glad to have you here.
            </MemberMessage>
        </>
    );
}

function PracticePane() {
    return (
        <>
            <DateDivider tone="new">Newest</DateDivider>

            <BotMessage command="/practice topic" lead={<>Generated by <Mention>@Member</Mention></>}>
                <Embed>
                    <p className="text-[15px] font-bold text-[#f2f3f5]">🗣️ Table Topic</p>
                    <p className="mt-2 flex flex-wrap gap-1.5">
                        <Tag>📁 General</Tag>
                        <Tag>🔴 Hard</Tag>
                    </p>
                    <p className="mt-3 text-[13px] font-bold text-[#f2f3f5]">
                        How should cities balance the needs of pedestrians, cyclists, and drivers?
                    </p>
                </Embed>
                <div className="mt-2 flex flex-wrap gap-2">
                    <FakeButton tone="primary">➡ Next Prompt</FakeButton>
                    <FakeButton tone="neutral">🎲 Word</FakeButton>
                    <FakeButton tone="success">⏱ Start 2 min</FakeButton>
                </div>
            </BotMessage>

            <BotMessage>
                <Embed className="w-fit">
                    <p className="text-[15px] font-bold text-[#f2f3f5]">✅ Timer ended</p>
                </Embed>
            </BotMessage>

            <BotMessage>
                <p className="text-[15px] text-[#dbdee1]">
                    ⏰ <Mention>@Member</Mention> Table Topic time’s up!
                </p>
            </BotMessage>

            <DateDivider>Earlier</DateDivider>

            <BotMessage lead={<>Generated by <Mention>@Member</Mention></>}>
                <Embed>
                    <p className="text-[15px] font-bold text-[#f2f3f5]">👅 Tongue Twisters</p>
                    <ol className="mt-2 space-y-0.5 text-[13px] text-[#dbdee1]">
                        <li>1. Photographers focus on the fine, fading light.</li>
                        <li>2. Students share stories, then start sketching.</li>
                        <li>3. Frame the family photograph carefully.</li>
                    </ol>
                    <p className="mt-3 flex flex-wrap gap-1.5">
                        <Tag>🌐 English</Tag>
                        <Tag>🟡 Medium</Tag>
                    </p>
                </Embed>
                <div className="mt-2 flex flex-wrap gap-2">
                    <FakeButton tone="primary">🔄 Regenerate</FakeButton>
                    <FakeButton tone="neutral">🎤 New Speaker</FakeButton>
                </div>
            </BotMessage>

            <BotMessage command="/practice image" lead={<>Generated by <Mention>@Member</Mention></>}>
                <Embed>
                    <p className="text-[15px] font-bold text-[#f2f3f5]">🖼️ Image Speaking Practice</p>
                    <p className="mt-2 text-[13px] text-[#dbdee1]">
                        Describe what you see, or tell a short story inspired by this image.
                    </p>
                    <p className="mt-2 text-[13px] text-[#8fb4ff]">📷 Photo credit shown here</p>
                    <div
                        aria-hidden
                        className="mt-3 flex h-28 items-center justify-center rounded bg-gradient-to-br from-[#2f6fca]/40 via-[#35b9bd]/25 to-[#7169d9]/40 text-xs text-[#b5bac1]"
                    >
                        A practice photo appears here
                    </div>
                    <p className="mt-3 text-xs text-[#dbdee1]">
                        Tip: mention what’s happening, who’s involved, and why it might be happening.
                    </p>
                </Embed>
                <div className="mt-2 flex flex-wrap gap-2">
                    <FakeButton tone="primary">🔄 Regenerate</FakeButton>
                    <FakeButton tone="neutral">🎤 New Speaker</FakeButton>
                    <FakeButton tone="success">⏱ Start 2 min</FakeButton>
                </div>
            </BotMessage>
        </>
    );
}

function StoriesPane() {
    return (
        <>
            <DateDivider>Earlier</DateDivider>
            <MemberMessage name="Sam" color="#f7b955">
                I also go to a busy street or a café and talk to the group while people around me can see and hear
                me. That used to trigger my anxiety a lot. The more I did it, the more comfortable I became.
            </MemberMessage>

            <DateDivider>Yesterday</DateDivider>
            <MemberMessage name="Riley" color="#fd868c" reactions={[{emoji: "👋", count: 1, active: true}]}>
                {"Hi everyone, I’m Riley. I’ve stammered since childhood and I’m finally working on my speech.\n\nI joined to practise speaking and meet others who understand. Really happy to be here, thank you!"}
            </MemberMessage>
        </>
    );
}

function EventsPane() {
    return (
        <>
            <DateDivider>Event announcement</DateDivider>
            <BotMessage time="Example">
                <p className="mt-0.5 text-[15px] text-[#dbdee1]">
                    This is a <span className="font-semibold text-[#f2f3f5]">voluntary peer-support exercise</span>. You
                    can pass or step out of any challenge at any time.
                </p>
                <p className="mt-2 text-[15px] text-[#dbdee1]">Come prepared to step outside your comfort zone.</p>
                <p className="mt-2 text-[15px] text-[#dbdee1]">
                    📅 <span className="font-semibold text-[#f2f3f5]">When:</span> Saturday, 8:30 PM
                </p>

                <div className="mt-2 max-w-[34rem] overflow-hidden rounded-lg border border-[#1e1f22] bg-[#2b2d31]">
                    <div className="p-3">
                        <p className="text-xs font-semibold text-[#949ba4]">Saturday · 8:30 PM</p>
                        <p className="mt-1 text-[15px] font-bold text-[#f2f3f5]">Real-World Speaking Pressure Test</p>
                        <p className="text-[13px] text-[#b5bac1]">High-Pressure Speaking Practice</p>
                        <p className="mt-2 text-[13px] text-[#dbdee1]">
                            A controlled speaking session designed to simulate real-world pressure, anxiety, and
                            unexpected
                            speaking situations…
                        </p>
                    </div>
                    <div
                        className="flex items-center justify-between gap-3 border-t border-[#1e1f22] px-3 py-2.5 text-[13px]">
            <span className="flex min-w-0 items-center gap-2 text-[#b5bac1]">
              <Radio aria-hidden className="size-4 shrink-0"/>
              <span className="truncate">StamUnity Stage</span>
            </span>
                        <FakeButton tone="neutral">⭐ Interested</FakeButton>
                    </div>
                </div>
            </BotMessage>
        </>
    );
}

const panes: Record<ViewId, () => ReactNode> = {
    practice: () => <PracticePane/>,
    welcome: () => <WelcomePane/>,
    progress: () => <StoriesPane/>,
    events: () => <EventsPane/>,
};

/* -------------------------------------------------------------------------- */
/* Main component                                                             */

/* -------------------------------------------------------------------------- */

/**
 * Illustrative mock of the StamUnity Discord server, built from the real channel structure
 * and the bot's real message styles. It shows no real members, messages or numbers.
 */
export function DiscordPreview() {
    const [view, setView] = useState<ViewId>("practice");
    const current = views[view];

    return (
        <figure>
            <div
                role="group"
                aria-label="Example of the StamUnity Discord server"
                className="grid h-[38rem] grid-cols-1 overflow-hidden rounded-3xl border border-line bg-[#313338] shadow-xl shadow-brand-900/10 sm:h-[43rem] sm:grid-cols-[15.5rem_1fr] dark:shadow-none"
            >
                {/* Channel list */}
                <div aria-hidden className="relative hidden min-h-0 flex-col bg-[#2b2d31] sm:flex">
                    <div
                        className="flex h-12 shrink-0 items-center justify-between border-b border-[#1e1f22] px-4 text-[15px] font-semibold text-[#f2f3f5]">
            <span className="flex items-center gap-2">
              <Image src="/logo-mark.png" alt="" width={20} height={20} className="size-5"/>
              StamUnity
            </span>
                        <ChevronDown className="size-4 text-[#b5bac1]"/>
                    </div>

                    <div className="relative min-h-0 flex-1">
                        <div className="h-full overflow-hidden px-2 py-3 text-[15px]">
                            <div
                                className="flex items-center gap-2 rounded bg-[#1e1f22] px-2.5 py-1.5 text-[13px] text-[#949ba4]">
                                <Search className="size-4 shrink-0"/>
                                Search
                            </div>

                            {categories.map((category) => (
                                <div key={category.name} className="mt-4">
                                    <p className="flex items-center gap-1 px-1 text-xs font-semibold text-[#949ba4]">
                                        <ChevronDown className="size-3"/>
                                        {category.emoji && <span aria-hidden>{category.emoji}</span>}
                                        {category.name}
                                    </p>
                                    <ul className="mt-1 space-y-0.5">
                                        {category.channels.map((channel) => {
                                            const Icon = channelIcons[channel.kind];
                                            const active = channel.name === current.sidebarActive;
                                            const occupied = channel.members?.length ?? 0;
                                            return (
                                                <li key={channel.name}>
                                                    <div
                                                        className={cn(
                                                            "flex items-center gap-2 rounded px-2 py-1.5",
                                                            active ? "bg-[#404249] text-[#f2f3f5]" : "text-[#949ba4]",
                                                            occupied > 0 && "text-[#dbdee1]",
                                                        )}
                                                    >
                                                        <Icon className="size-[18px] shrink-0 opacity-80"/>
                                                        {channel.emoji && <span aria-hidden
                                                                                className="text-[15px] leading-none">{channel.emoji}</span>}
                                                        <span className="truncate">{channel.name}</span>
                                                        {channel.limit !== undefined && (
                                                            <span
                                                                className="ml-auto flex shrink-0 overflow-hidden rounded bg-[#1e1f22] text-[11px] leading-5 tabular-nums">
                                <span className="px-1.5 text-[#dbdee1]">{pad(occupied)}</span>
                                <span className="bg-[#2b2d31] px-1.5 text-[#949ba4]">{pad(channel.limit)}</span>
                              </span>
                                                        )}
                                                    </div>
                                                    {channel.members && channel.members.length > 0 && (
                                                        <ul className="mt-0.5 mb-1 space-y-0.5 pl-7">
                                                            {channel.members.map((member) => (
                                                                <li key={member.name}
                                                                    className="flex items-center gap-2 rounded px-2 py-0.5 text-[14px] text-[#b5bac1]">
                                  <span
                                      className={cn(
                                          "flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-[#0f2b2d]",
                                          member.speaking && "ring-2 ring-[#23a559] ring-offset-1 ring-offset-[#2b2d31]",
                                      )}
                                      style={{backgroundColor: member.color}}
                                  >
                                    {member.name.charAt(0)}
                                  </span>
                                                                    <span className="truncate">{member.name}</span>
                                                                    {member.muted && <MicOff aria-hidden
                                                                                             className="ml-auto size-3.5 shrink-0 text-[#f23f42]"/>}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <div
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#2b2d31] to-transparent"/>
                    </div>

                    {/* Connected-to-voice bar, like Discord's */}
                    <div className="flex shrink-0 items-center gap-2 border-t border-[#1e1f22] bg-[#232428] px-3 py-2">
                        <Signal className="size-4 shrink-0 text-[#23a559]"/>
                        <div className="min-w-0 leading-tight">
                            <p className="text-[13px] font-semibold text-[#23a559]">Voice connected</p>
                            <p className="truncate text-xs text-[#949ba4]">🎯 Practice lobby / StamUnity</p>
                        </div>
                    </div>
                </div>

                {/* Chat */}
                <div className="flex min-h-0 min-w-0 flex-col">
                    <div className="flex h-12 shrink-0 items-center gap-2 border-b border-[#1e1f22] px-4 text-[15px]">
                        {current.header}
                    </div>

                    <div role="group" aria-label="Choose an example channel"
                         className="flex shrink-0 gap-2 overflow-x-auto px-4 pt-3">
                        {(Object.keys(views) as ViewId[]).map((id) => (
                            <button
                                key={id}
                                type="button"
                                aria-pressed={view === id}
                                onClick={() => setView(id)}
                                className={cn(
                                    "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                                    view === id ? "bg-[#5865f2] text-white" : "bg-[#404249] text-[#dbdee1] hover:bg-[#4a4d55]",
                                )}
                            >
                                {views[id].tab}
                            </button>
                        ))}
                    </div>

                    {/* Mobile: the sidebar is hidden, so surface the voice room here */}
                    <div aria-hidden
                         className="mx-4 mt-3 flex shrink-0 items-center gap-2 rounded-lg bg-[#2b2d31] px-3 py-2 text-[13px] sm:hidden">
                        <Volume2 className="size-4 shrink-0 text-[#23a559]"/>
                        <span className="truncate text-[#dbdee1]">🎯 Practice lobby</span>
                        <span className="ml-auto flex -space-x-1.5">
              {lobbyMembers.map((m) => (
                  <span
                      key={m.name}
                      className="flex size-5 items-center justify-center rounded-full text-[10px] font-bold text-[#0f2b2d] ring-2 ring-[#2b2d31]"
                      style={{backgroundColor: m.color}}
                  >
                  {m.name.charAt(0)}
                </span>
              ))}
            </span>
                    </div>

                    <div className="relative min-h-0 flex-1">
                        <div className="h-full space-y-5 overflow-hidden px-4 py-5 text-[#dbdee1]">
                            {panes[view]()}
                        </div>
                        <div
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#313338] to-transparent"/>
                    </div>

                    <div aria-hidden className="shrink-0 px-4 pb-4">
                        <div
                            className="flex items-center justify-between rounded-lg bg-[#383a40] px-4 py-2.5 text-[15px] text-[#949ba4]">
                            <span className="truncate">{current.composer}</span>
                            <Send className="size-4 shrink-0"/>
                        </div>
                    </div>
                </div>
            </div>

            <figcaption className="mt-4 text-sm text-muted">
                An illustrative preview of the StamUnity Discord server, based on its real channels, bot
                prompts and events. Names are placeholders and no real member data is shown.
            </figcaption>
        </figure>
    );
}