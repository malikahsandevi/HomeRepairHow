# HomeRepairHow

Static, fast, mobile-friendly home repair how-to site for US homeowners and
renters. Built with **Next.js (App Router) + TypeScript + Tailwind CSS +
Lucide icons**, exported as a fully static site (`output: 'export'`). No
server, no database, no accounts, no comments, no login, no newsletter.

> **Status:** live at https://homerepairhow.web.app (Firebase Hosting,
> project `homerepairhow`; `firebase.json` + `.firebaserc` are in the repo,
> public dir `out`). Ads via Adsterra (live codes, website ID 6313324). Contact
> and Affiliate Disclosure pages were removed by owner order 2026-12-25.
> Still open (see Placeholders): Keyword Planner validation of the 10
> topics (no search volume verified yet), legal review (domain stays web.app by owner decision 2026-12-25), and a qualified-person content review.
>
> **Design:** "workshop manual / repair handbook" — cream paper, ink-green
> text, safety-orange accent, deep-green secondary, Fraunces display serif
> + Inter + IBM Plex Mono spec labels, stamp badges, dashed cut-lines.
> Light and dark themes (single header icon button, choice persisted).
> The home page is guides-first: "What's broken?" finder + numbered
> guide index (table of contents), never service cards. Guide pages
> print as a clean checklist sheet.

## What's inside

- **Home** — handbook cover, "What's broken?" guide finder (live search +
  chapter tabs), numbered guide index, featured guide, chapters ledger
- **10 guides** — Plumbing (running toilet, unclog sink, unclog toilet,
  replace shower head), Walls and Drywall (patch drywall, recaulk bathtub),
  Doors and Hardware (squeaky door, loose door handle), Electrical (reset
  GFCI outlet, smoke alarm battery)
- **Repair Tips blog (`/blog/`)** — 32 short visual posts (Plumbing 8,
  Walls & Paint 8, Doors & Hardware 6, Electrical & Safety 6, Home Care 4)
  with search + category filter, labeled diagrams with numbered callouts
  and action arrows, quick answer, numbered tip cards, do/don't checklist,
  call-a-pro box, 2 official/manufacturer sources each, related guide +
  related tips. Data: `lib/blog.ts` + `lib/blog-posts-a.ts` /
  `lib/blog-posts-b.ts`; visuals: `components/TipVisual.tsx`
- **4 category pages** — only categories with at least 2 guides (no Outdoor
  category in v1)
- **About, Editorial Policy, Privacy Policy, Terms of Use, Disclaimer,
  404** (Contact and Affiliate Disclosure removed 2026-12-25, owner order)
- `sitemap.xml`, `robots.txt`, canonical tags, unique meta title/description
  per page, Article + BreadcrumbList + FAQ schema on guides, Organization
  schema on home

Every guide follows the same template, in order: title + last-reviewed
date → safety warning box → short answer → tools and materials → time
and difficulty → numbered steps → when to call a professional → common
mistakes → sources (official/manufacturer only) → FAQ.

## Run it locally

```bash
npm install
npm run dev        # development server
npm run build      # static export into out/
npm run preview    # serve out/ at http://localhost:8941
npm run verify     # crawl out/ and run the full verification battery
npm run typecheck  # TypeScript check
```

Requirements: Node.js 20+ (built with Node 24). Versions match the owner's
Debtvia site: Next.js 16.5.3, React 19.3.1, Tailwind CSS 4.3.5,
lucide-react, TypeScript.

## Edit a guide

All guide content lives in **`lib/guides.ts`** as typed data. Find the
guide object by its `slug`, edit the text, update its `updated` date, then
`npm run build`. The home page, category pages, related guides, and
sitemap update automatically.

Content rules (strict — see the brief): never invent statistics, prices,
quotes, reviews, or credentials; no advice to work on live circuits, gas
lines, or load-bearing walls; write from scratch, never copy other sites;
plain American English; at least 2 official/manufacturer sources per
guide; review each guide at least every 12 months.

## Add a new guide

1. Copy an existing guide object in `lib/guides.ts`.
2. Give it a unique `slug` (kebab-case, e.g. `fix-a-dripping-faucet`), a
   title in the form "How to …", a category, and a unique meta
   `description`.
3. Fill every field — safety, short answer, tools, time, difficulty,
   steps, call-a-professional conditions, common mistakes, at least 2
   official/manufacturer sources with real URLs, and 3–5 FAQs.
4. `npm run build && npm run verify`.

A category page is generated automatically once a category has **at least
2 guides**. To add a new category, add it to the `categories` array and
the `CategorySlug` type in `lib/guides.ts`.

## Set the real domain (one place)

Everything owner-specific lives in **`lib/site-config.ts`**. Set:

```ts
siteUrl: 'https://your-real-domain.com',
```

That one value drives canonical tags, `sitemap.xml`, `robots.txt`, and
Open Graph URLs. The site currently runs on the Firebase default domain
(`https://homerepairhow.web.app`); replace it here when a custom domain
is bought, then rebuild and redeploy.

## Adsterra ads (LIVE codes)

The full ad slot system is built (`components/AdSlot.tsx`): leaderboard,
native, and box placements in content (never header/hero/footer, never
two blocks together), left/right sticky rails on wide desktop only
(>=1600px, inside the content zone, stopping before the footer),
per-screen unit sizes, lazy loading near the viewport, slots completely
invisible until an ad fills and never disappearing after, print hides
ads. Privacy Policy carries the Adsterra cookies disclosure and
opt-out links.

**Account values (saved 2026-12-25 — never reopen the panel for these):**
website `homerepairhow.web.app`, website ID **6313324**, status Approved,
adult ads OFF, no popunder. Codes are in `lib/site-config.ts` ->
`ads.adsterra` with `enabled: true`.

| Slot | Size | Unit ID | Key |
|---|---|---|---|
| leaderboard.mobile | 320x50 | 33091759 | 8b8a67a6b8359b5d50a1dfcf661aefc3 |
| leaderboard.tablet | 468x60 | 33091755 | 6f739aa414aea35f598eb837e8efc4cf |
| leaderboard.desktop | 728x90 | 33091760 | e35e3e8ed641bf6ca55c74c5fbac4515 |
| native (all screens) | responsive | 33091754 | 0c81a67b1e57a8e289365369d700ad3a |
| box (all screens) | 300x250 | 33091756 | 7bd59187fe49a8280c0a46267046cb99 |
| railLeft.desktop | 160x600 | 33091758 | 3592ed576f71d60e70349b60903da3ce |
| railRight.desktop | 160x300 | 33091757 | 9a5d7415fffaf118ec7e46a1a0385b06 |

Banner invoke host: `https://bauval.org/22/<key>`; native:
`https://bauval.org/21/<key>` + container div. Never click your own ads.

**Density (owner order 2026-12-25, 4-7 ads per page):** home / guide /
blog post = 5 in-content slots; category / blog index / static pages = 4;
404 = 2; profile = none. Wide desktop (>=1600px) adds the 2 rails
(7 / 6 total). Native appears once per page (fixed container id);
leaderboard and box each appear at most twice. The second slots
(`leaderboard2`, `box2` in config) currently fall back to the primary
unit codes — banner injections are serialized page-wide so repeat
slots inject independently, but for guaranteed independent fill create
unique second units in Adsterra (320x50, 468x60, 728x90, 300x250) and
paste their codes into `leaderboard2` / `box2`.

## Cache system + loading design

Everything loads to the reader's browser cache — nothing reader-side
is stored on a server, and there is **no save/bookmark option**.

- **Service worker** (`public/sw.js`, registered production-only by
  `components/CacheAndLoader.tsx`): precaches home + blog index;
  cache-first for `/_next/static/`, fonts and images; network-first
  HTML/route data with cached-page offline fallback (opened guides
  work offline, content never stale-forever). Adsterra, Firebase
  Auth and all cross-origin requests are never cached. Versioned
  cache names (`hrh-v1-*`) with old-cache cleanup — bump `VERSION`
  in `sw.js` to retire caches.
- **Cache headers** (`firebase.json`): immutable 1-year for
  `/_next/static/**` and fonts, 7-day + stale-while-revalidate for
  images, `no-cache` for `/sw.js` and HTML.
- **Loading design**: branded first-load screen (logo mark drawing
  itself, dashed cut-line progress bar, "OPENING THE HANDBOOK",
  theme-aware, once per session, fades out on hydration, CSS
  failsafe so it can never trap the page); `loading.tsx` skeletons
  for home/guide/blog/post mirroring the real layout; diagram
  fade-in on viewport entry; inline brand spinners on async
  buttons. `prefers-reduced-motion` disables the animations.

## Languages (52, machine-translated)

Owner order 2026-12-25: 40+ languages and the site must actually
translate. Implementation (`lib/languages.ts` +
`components/LanguagePicker.tsx`):

- **52 languages** in a custom header picker (Globe button, search
  filter, native names; full picker also inside the mobile menu).
  Includes Urdu, Hindi, Arabic, Spanish, French, German, Portuguese,
  Russian, Chinese Simplified/Traditional, Japanese, Korean, and 40
  more.
- **Real translation** via the Google Translate website element —
  the whole page (guides, blog, UI) translates in place. Google's
  banner/gadget chrome is hidden; the picker footer carries the
  "Machine translation by Google" attribution. Diagram SVG labels
  may stay English; diagrams themselves are never broken by it.
- **Lazy**: the translate script loads only on first picker open or
  when a non-English `googtrans` cookie exists, so English visitors
  pay nothing. The choice persists in the `googtrans` cookie across
  pages/reloads; choosing English clears it and restores the
  original text.
- **RTL** (Urdu, Arabic, Persian, Pashto, Hebrew) sets `dir="rtl"` +
  `lang` on `<html>` pre-paint from the cookie; diagrams and ad
  slots keep left-to-right geometry.
- **Honesty/SEO**: this is machine translation, not reviewed
  translations. English is the original and canonical version;
  there is deliberately **no hreflang** for machine-translated
  variants.

## Firebase login (LIVE config)

Optional accounts: Google + Email/Password sign-in and a `/profile/`
page (account info only). No save/bookmark option, no Firestore use,
no reader database. Guides are fully usable without an account.

Console setup DONE 2026-12-25 (owner's Chrome, project `homerepairhow`):
Web app registered and config filled in `lib/firebase-config.ts`;
Google + Email/Password enabled; authorized domains confirmed
(`homerepairhow.web.app`, `homerepairhow.firebaseapp.com`, `localhost`).
A Firestore database exists in the console from before the
no-Firestore order — it is unused and code must not use it.

Search Console: verification meta tag is in `app/layout.tsx`
(`verification.google`). After deploy, verify the property and submit
`https://homerepairhow.web.app/sitemap.xml` (pending parent round).

Firebase Analytics is intentionally not initialized.

## Google Tag Manager (LIVE container)

Owner's GTM container **GTM-N4GLC7P2** installed 2026-12-25. The ID
lives in `lib/site-config.ts` -> `analytics.gtmId` (empty = no GTM);
`app/layout.tsx` initialises `dataLayer`, loads `gtm.js` async in the
head once per page, and ships the standard noscript iframe right
after the opening body tag. Which measurement/marketing tags fire is
controlled in the GTM dashboard, not in this codebase — direct GA4
(gtag.js) config stays off so tags are not double-loaded. Privacy
Policy carries the GTM/analytics cookies disclosure with Google
privacy + opt-out links. The service worker never caches
googletagmanager.com (all cross-origin requests bypass the cache).

## Deploy the static output

`npm run build` produces `out/` — plain HTML/CSS/JS. Deploy that folder to
any static host behind your custom domain, for example:

- **Firebase Hosting:** `firebase init hosting` (public dir `out`), then
  `firebase deploy --only hosting`
- **Vercel:** import the repo, or `vercel deploy` — Next.js static export
  is detected automatically
- **Cloudflare Pages / Netlify:** build command `npm run build`, output
  directory `out`

## PLACEHOLDERS — owner items still open

Nothing in this list is rendered on the site as placeholder text — the
legal pages are written generically and there is deliberately no
public contact email (guides only, no personal repair advice).
These are owner decisions/reviews that remain:

| # | Item | Where |
|---|------|-------|
| 1 | Custom domain to replace `https://homerepairhow.web.app` (optional; site is live on web.app) | `lib/site-config.ts` → `siteUrl` |
| 2 | Legal entity name, business address, jurisdiction (confirm; then add to Privacy/Terms if required) | `lib/site-config.ts` → `legalEntity`, `businessAddress`, `jurisdiction` (config only, not rendered) |
| 3 | ~~Adsterra listing + codes~~ — done 2026-12-25, website ID 6313324, enabled | `lib/site-config.ts` → `ads.adsterra` |
| 3b | ~~Firebase console setup~~ — done 2026-12-25; Search Console verify + sitemap submit after deploy | `lib/firebase-config.ts`, `app/layout.tsx` |
| 4 | ~~Google Tag Manager~~ — done 2026-12-25, container GTM-N4GLC7P2; tags managed in GTM dashboard | `lib/site-config.ts` → `analytics.gtmId` |
| 5 | ~~Affiliate links~~ — dropped by owner 2026-12-25 (Affiliate Disclosure page removed) | — |
| 6 | **Keyword validation:** check all 10 topics in Google Keyword Planner; only keep topics with reasonable volume/CPC. No volume is verified yet | owner task |
| 7 | Legal review of Privacy Policy and Terms of Use | owner / lawyer |
| 8 | Qualified-person content review (licensed tradesperson per category) | owner task — biggest risk on this site is wrong or dangerous advice |
| 9 | Author details review on About page (name/background are filled honestly: software developer, not a licensed contractor — confirm wording) | `lib/site-config.ts` → `author`, `app/about/page.tsx` |

## Project structure

```
app/                  Routes (home, guides/[slug], category/[slug],
                      about, editorial-policy, privacy-policy, terms,
                      disclaimer, 404, sitemap.ts, robots.ts)
components/           Header (mobile menu + theme toggle), Footer,
                      GuideFinder (search + index), GuideRow,
                      FaqAccordion, ToolsChecklist, StaticPage, JsonLd
lib/guides.ts         All guide + category content (typed data)
lib/site-config.ts    Domain, Adsterra units, analytics switches
lib/firebase-config.ts Firebase web config (empty = login UI hidden)
lib/auth.tsx          Auth provider, login modal, save button
components/GuideVisual.tsx  Hand-built labeled SVG diagram per guide
components/AdSlot.tsx Adsterra slots + sticky rails
scripts/verify.mjs    Verification battery for the static export
public/favicon.svg
out/                  Static export (generated by npm run build)
```
