import {
  BookOpen,
  Coffee,
  Drama,
  HeartHandshake,
  MessagesSquare,
  Mic,
  type LucideIcon,
} from "lucide-react";
import type { Accent } from "@/lib/accent";

/* -------------------------------------------------------------------------- */
/* Activities                                                                 */
/* -------------------------------------------------------------------------- */

export interface Activity {
  slug: string;
  title: string;
  icon: LucideIcon;
  accent: Accent;
  /** One-line summary used on cards. */
  summary: string;
  /** Longer description used on /activities. */
  description: string;
  details: string[];
  goodFor: string;
}

export const activities: Activity[] = [
  {
    slug: "voice-video-conversations",
    accent: "blue",
    title: "Voice & Video Conversations",
    icon: Mic,
    summary:
      "Spontaneous, unscripted chats with people who understand — on voice, on camera, or just listening in.",
    description:
      "Open conversation is the heart of StamUnity. Hop into a voice or video room, say hello and talk about anything: your day, a show you are watching, something you are learning. There is no agenda, no performance and nobody timing you.",
    details: [
      "Join with your microphone, your camera, both, or neither.",
      "Pauses, repetitions and blocks are completely normal here.",
      "Conversations happen in whichever languages the people in the room share.",
    ],
    goodFor: "Practising real, unplanned conversation in a low-pressure setting.",
  },
  {
    slug: "read-aloud-practice",
    accent: "teal",
    title: "Read-Aloud Practice",
    icon: BookOpen,
    summary: "Take turns reading a passage, an article or a speech — at whatever pace feels right.",
    description:
      "Reading aloud removes the pressure of finding the right words, so you can focus on how it feels to use your voice. Members take turns reading something they chose while the others listen and cheer them on.",
    details: [
      "Choose your own text and your own length.",
      "Listeners offer encouragement, not corrections.",
      "Pass whenever you like — listening counts as taking part.",
    ],
    goodFor: "Building a comfortable, repeatable speaking routine.",
  },
  {
    slug: "roleplay-activities",
    accent: "amber",
    title: "Roleplay Activities",
    icon: Drama,
    summary:
      "Rehearse real-life situations — ordering food, phone calls, interviews — with supportive partners.",
    description:
      "Some situations feel harder than others. Roleplay lets you rehearse them in a friendly setting: you pick the scenario, your partner plays along, and you can try it again as many times as you want.",
    details: [
      "You choose the scenario and how challenging it should be.",
      "Repeat a scene as often as you like, or swap roles.",
      "Debrief afterwards if that helps, or simply move on.",
    ],
    goodFor: "Gaining confidence before situations you find stressful.",
  },
  {
    slug: "table-topics",
    accent: "violet",
    title: "Table Topics",
    icon: MessagesSquare,
    summary: "Draw a prompt, talk for a minute or two and enjoy thinking out loud.",
    description:
      "Table topics are short, spontaneous speaking prompts: a favourite meal, a perfect day, an unpopular opinion. You get a topic, speak for as long as you like, and the group responds with curiosity — never judgement.",
    details: [
      "Prompts are light-hearted and easy to answer.",
      "Speak for as long or as briefly as you want.",
      "A friendly way to practise organising your thoughts out loud.",
    ],
    goodFor: "Practising spontaneous speaking without the fear of getting it wrong.",
  },
  {
    slug: "casual-hangouts",
    accent: "coral",
    title: "Casual Hangouts",
    icon: Coffee,
    summary: "No agenda — games, music, co-working or a chat about nothing in particular.",
    description:
      "Not every get-together needs a purpose. Casual hangouts are relaxed spaces to drop in, keep someone company and get to know the people behind the usernames.",
    details: [
      "Drop in and out whenever you like.",
      "Bring a hobby, a drink, or just yourself.",
      "Friendships often start in the quiet moments.",
    ],
    goodFor: "Feeling part of a community, not just attending sessions.",
  },
  {
    slug: "peer-support",
    accent: "blue",
    title: "Peer Support",
    icon: HeartHandshake,
    summary: "Swap experiences, ask questions and celebrate wins with people who get it.",
    description:
      "Many members have spent years feeling alone with their stutter. Here you can share what is going well and what is hard, ask questions, and learn from the experiences of others. Supporters, friends and family are welcome too.",
    details: [
      "Share as much or as little as you want.",
      "Learn from lived experience across many countries and cultures.",
      "Peer support complements — it does not replace — professional speech therapy or mental-health care.",
    ],
    goodFor: "Knowing you are not the only one.",
  },
];

/* -------------------------------------------------------------------------- */
/* Values & philosophy                                                        */
/* -------------------------------------------------------------------------- */

export interface Principle {
  title: string;
  text: string;
}

/** Four headline ideas shown on the homepage. */
export const philosophy: Principle[] = [
  {
    title: "Take your time.",
    text: "There is no clock here. Pause, breathe, start again — we will wait.",
  },
  {
    title: "Allow your stutter.",
    text: "Your speech is welcome exactly as it is. Stuttering openly is not a failure.",
  },
  {
    title: "No rush.",
    text: "Nobody finishes your sentences. Conversation moves at the speed of the people in it.",
  },
  {
    title: "Progress over perfection.",
    text: "Showing up and practising matters more than any single fluent — or not-so-fluent — conversation.",
  },
];

/** The fuller set of community values shown on /about. */
export const values: Principle[] = [
  { title: "Take your time", text: "Speaking at your own pace is always respected." },
  { title: "Allow yourself to stutter", text: "No hiding, masking or apologising required." },
  { title: "No pressure to speak perfectly", text: "Fluency is not the goal of any session." },
  { title: "Consistency over perfection", text: "Small, regular practice beats occasional big efforts." },
  {
    title: "Practice, connection and mutual understanding",
    text: "We learn from each other and look out for each other.",
  },
];

export const whoIsWelcome: string[] = [
  "People who stutter",
  "People working on their speech fluency",
  "Supporters, friends and family members",
  "Anyone who wants to understand stuttering better",
];

/* -------------------------------------------------------------------------- */
/* Resources                                                                  */
/* -------------------------------------------------------------------------- */

export interface ResourceOrganisation {
  name: string;
  url: string;
  description: string;
}

export const resourceOrganisations: ResourceOrganisation[] = [
  {
    name: "The Stuttering Foundation",
    url: "https://www.stutteringhelp.org",
    description:
      "A US non-profit offering free information, guidance and referrals for people who stutter, parents and professionals.",
  },
  {
    name: "National Stuttering Association",
    url: "https://westutter.org",
    description:
      "A US-based self-help organisation with local chapters, events and an annual conference.",
  },
  {
    name: "FRIENDS: The National Association of Young People Who Stutter",
    url: "https://friendswhostutter.org",
    description: "Support, events and resources for young people who stutter and their families.",
  },
  {
    name: "STAMMA",
    url: "https://stamma.org",
    description:
      "The UK's stammering charity (formerly the British Stammering Association), offering information and support.",
  },
  {
    name: "International Stuttering Association",
    url: "https://www.isastutter.org",
    description:
      "A worldwide network of national self-help organisations for people who stutter.",
  },
];

export interface Article {
  slug: string;
  title: string;
  summary: string;
  paragraphs?: string[];
  list?: { heading: string; items: string[] };
  closing?: string;
}

export const articles: Article[] = [
  {
    slug: "what-is-stuttering",
    title: "What is stuttering?",
    summary: "A short, plain-language introduction to stuttering (also called stammering).",
    paragraphs: [
      "Stuttering, also called stammering, is a difference in the flow of speech. People who stutter may repeat sounds or syllables, stretch sounds out, or get stuck on a word with no sound coming out at all — often called a block. Many also feel physical tension while speaking, or choose different words to avoid the ones they expect to be difficult.",
      "Stuttering varies from person to person and from moment to moment. It can change with the situation, the listener, the topic and how someone is feeling. Many people stutter less when they speak alone, sing or speak in unison with others, which is one reason it is so often misunderstood.",
      "Stuttering is not caused by nervousness, low intelligence or poor parenting. Feeling anxious can make stuttering more noticeable for some people, and stuttering can understandably make speaking situations feel stressful — but research points to a mix of genetic and neurological factors behind the stutter itself.",
      "Most stuttering begins in early childhood. Many children grow out of it, while for others it continues into adulthood. A speech-language pathologist (speech and language therapist) with experience in fluency can help you or your child explore support options.",
    ],
  },
  {
    slug: "how-to-support-someone-who-stutters",
    title: "How to support someone who stutters",
    summary: "Small changes in how you listen can make a big difference.",
    list: {
      heading: "Simple things that help",
      items: [
        "Give them time. Wait patiently instead of finishing their sentences or filling in words.",
        "Keep natural eye contact and relaxed body language while they speak.",
        "Skip advice like “slow down”, “relax” or “take a deep breath” — it rarely helps and can feel dismissive.",
        "Respond to what they are saying, not how they are saying it.",
        "Ask how they would like you to help. Everyone’s preferences are different.",
        "Treat stuttering as a normal part of the conversation, not a problem to fix or an awkward moment to rescue.",
      ],
    },
    closing:
      "Supporters, friends and family are always welcome in StamUnity — it is a good place to listen, learn and ask questions.",
  },
  {
    slug: "making-speaking-practice-a-habit",
    title: "Making speaking practice a habit",
    summary: "Why consistency matters more than fluency, and how to set goals that feel kind.",
    paragraphs: [
      "Speaking confidence tends to grow through repetition in safe settings. Short, regular sessions are easier to sustain than occasional long ones, and they make speaking feel more familiar over time.",
    ],
    list: {
      heading: "Ideas to try",
      items: [
        "Set goals about participation, not fluency — for example “say hello in the voice room” rather than “don’t block today”.",
        "Start in the lowest-pressure setting you can: listening, reading aloud, or a small group.",
        "Practise at a regular time so it becomes part of your week.",
        "Celebrate showing up, whatever the conversation sounded like.",
        "Rest on hard days. Taking a break is part of a sustainable routine.",
      ],
    },
    closing:
      "Peer practice works well alongside professional support if you choose to work with a speech-language pathologist.",
  },
];
