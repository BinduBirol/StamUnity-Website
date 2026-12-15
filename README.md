# StamUnity

Marketing site for **StamUnity**, a global, multilingual online community for people who stutter and their supporters. Built with Next.js (App Router), React, TypeScript and Tailwind CSS. Every page is statically generated and there is no backend or database yet.

## Quick start

```bash
npm install
cp .env.example .env.local   # then edit the values
npm run dev                  # http://localhost:3000
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build (all routes prerender as static content) |
| `npm run start` | Serve the production build |
| `npm run lint` | Type-check with `tsc --noEmit` |

Requires Node.js 20.9 or newer.

## Configuration

Set these in `.env.local` (and in your hosting provider's environment settings):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph, JSON-LD. No trailing slash. |
| `NEXT_PUBLIC_DISCORD_INVITE_URL` | Target of every "Join StamUnity" button. |
| `NEXT_PUBLIC_COMMUNITY_API_URL` | Optional. Base URL of the future community API. Leave empty for now. |
| `DISCORD_BOT_TOKEN`, `DISCORD_GUILD_ID` | Secrets (never commit). Let the server read events and the public channel guide. |
| `DISCORD_ACTIVITY_CHANNEL_ID` | Secret/config. Public text channel whose latest messages appear as "Live from Discord" on the homepage. Needs the bot to have View Channel + Read Message History and the Message Content intent. Webhooks can't be used (they can't read). |

`NEXT_PUBLIC_*` values are inlined at build time, so **rebuild after changing them**.

## Project structure

```
app/                     Routes, metadata, robots, sitemap, manifest, icons, OG image
  page.tsx               Homepage
  about | activities | community | resources | join
  error.tsx, not-found.tsx, community/loading.tsx
components/
  layout/                Header, footer, nav, mobile menu, theme toggle, logo
  sections/              Homepage sections + CTA banner + Discord preview mock
  community/             Dashboard (placeholder, loading, error and live-data views)
  ui/                    Button, JoinButton, Section, PageHero, Badge, ImagePlaceholder, JsonLd…
lib/
  site.ts                Site config, nav, absoluteUrl()
  seo.ts                 buildMetadata() for per-page title/description/canonical/OG/Twitter
  structured-data.ts     Organization, WebSite and BreadcrumbList JSON-LD
  content.ts             Activities, values, articles, resource links (edit copy here)
  theme.ts               Theme model + pre-paint init script
  api/                   client.ts (fetch helper) and community.ts (stats loader)
types/community.ts       Response contract for the future API
```

## Light, dark and system themes

The header has a three-way switch: **System**, **Light**, **Dark**. The choice is saved in `localStorage` and applied by a tiny inline script before first paint, so there is no flash. While **System** is selected the site follows OS changes live.

New visitors start on **Light**. To make them start on System instead, change `DEFAULT_THEME` in `lib/theme.ts`.

Colours use semantic tokens (`bg-page`, `bg-surface`, `text-fg`, `text-muted`, `border-line`) defined in `app/globals.css`, so components don't need per-theme styling.

### Palette (from the logo)

- **Brand blue** `brand-50 … brand-950` — primary buttons, links, focus rings.
- **Logo accents** — blue, teal, amber, coral, violet. Add `accent-teal` (etc.) to any wrapper, then use `bg-accent-soft` and `text-accent` inside it. Light and dark shades switch automatically. Helpers live in `lib/accent.ts`.
- **Dark mode** uses deep navy (`#0a1024` page, `#111a36` cards) rather than neutral grey, so it stays on-brand.
- Typography is Plus Jakarta Sans, self-hosted through `@fontsource-variable/plus-jakarta-sans` (no external font requests).

## Replacing placeholders

- **Photography:** `components/ui/ImagePlaceholder.tsx` renders a neutral placeholder. Add licensed photos to `public/images/` and pass `src="/images/your-file.jpg"` (the hero is in `components/sections/Hero.tsx`). Keep the descriptive `alt` text accurate.
- **Social links:** set the URLs in `lib/site.ts` (`siteConfig.social`). Entries left as `"#"` render as "coming soon" and are left out of the structured data.
- **Founding story:** `/about` describes how the community works but makes no claims about its history. Add one if you wish.
- **Logo and icons:** `public/logo-mark.png` is the transparent logo mark used in the header and hero. `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`, `public/logo.png`, `public/icon-*.png` and `app/opengraph-image.png` were generated from it. If you get a vector (SVG) version of the logo, swap it in for sharper results at large sizes.

## Connecting the community dashboard later

`/community` currently shows a "coming soon" placeholder with no numbers. The wiring is ready:

1. `types/community.ts` defines the response shape (members, growth, activity, voice participation, practice sessions, events). Adjust it to match the Worker's real responses.
2. `lib/api/community.ts` exposes `getCommunityStats()`. It returns `ok`, `error` or `not-configured`, and never throws. Update `STATS_ENDPOINT` to your Worker route.
3. Set `NEXT_PUBLIC_COMMUNITY_API_URL`. The dashboard switches from the placeholder to live panels (`components/community/StatsView.tsx`) on the next build/revalidation (responses are cached for 5 minutes).

No authentication is implemented. If the API needs a secret, call it from a Server Component with a server-only environment variable rather than a `NEXT_PUBLIC_*` one.

## SEO

- Unique title, description, canonical URL, Open Graph and Twitter card per page (`lib/seo.ts`)
- `robots.txt` and `sitemap.xml` generated from config (`app/robots.ts`, `app/sitemap.ts`)
- Organization and WebSite JSON-LD on every page, BreadcrumbList on inner pages
- Semantic landmarks, a single `<h1>` per page, a skip link and descriptive alt text
- After deploying, submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools

## Deploying to Cloudflare

Because every route is static, there are two routes. Check Cloudflare's current Next.js documentation before you start, since tooling changes quickly.

1. **Workers with the OpenNext adapter (full Next.js features, recommended once the dashboard goes live).** Follow Cloudflare's guide for `@opennextjs/cloudflare`: install the adapter and `wrangler`, add a `wrangler.jsonc`, then build and deploy with the adapter's CLI. Set the environment variables above as build variables.
2. **Static hosting.** If you stay fully static, you can add `output: "export"` to `next.config.ts` and serve the generated `out/` folder from Cloudflare's static asset hosting. The dashboard's server-side fetching would need to move to the browser, or to a rebuild trigger, before this works with live data. This route has not been tested in this project.

The site avoids Node-only dependencies (plain `fetch`, no filesystem access at runtime, `images.unoptimized` so no Node image optimiser is needed).

## Accessibility notes

Keyboard-navigable throughout, visible focus rings, `aria-current` on the active nav link, an accessible mobile menu (Escape closes it), native `<details>` for the FAQ, labelled landmarks, and `prefers-reduced-motion` support for all animation.

## Content notes

StamUnity is a peer community, not therapy. The site says so in the footer, on `/about` and on `/resources`. The articles are general information. Have them reviewed by a speech-language pathologist before presenting them as authoritative. Organisation descriptions on `/resources` were written from general knowledge, so confirm the links and wording before launch.
