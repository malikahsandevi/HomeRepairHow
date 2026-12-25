# HomeRepairHow

Static, fast, mobile-friendly home repair how-to site for US homeowners and
renters. Built with **Next.js (App Router) + TypeScript + Tailwind CSS +
Lucide icons**, exported as a fully static site (`output: 'export'`). No
server, no database, no accounts, no comments, no login, no newsletter.

> **Status:** live at https://homerepairhow.web.app (Firebase Hosting,
> project `homerepairhow`; `firebase.json` + `.firebaserc` are in the repo,
> public dir `out`). **No ads** and **no live affiliate links** yet.
> Still open (see Placeholders): Keyword Planner validation of the 10
> topics (no search volume verified yet), a custom domain to replace the
> web.app URL, legal review, and a qualified-person content review.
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
- **About, Editorial Policy, Contact, Privacy Policy, Terms of Use,
  Disclaimer, Affiliate Disclosure, 404**
- `sitemap.xml`, `robots.txt`, canonical tags, unique meta title/description
  per page, Article + BreadcrumbList + FAQ schema on guides, Organization
  schema on home

Every guide follows the same template, in order: title + last-reviewed
date → safety warning box → short answer → tools and materials (with
affiliate disclosure line) → time and difficulty → numbered steps → when
to call a professional → common mistakes → sources (official/manufacturer
only) → affiliate disclosure → FAQ.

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

## Adsterra ads (slot system ready, codes pending)

The full ad slot system is built (`components/AdSlot.tsx`): leaderboard,
native, and box placements in content (never header/hero/footer, never
two blocks together), left/right sticky rails on wide desktop only
(>=1600px, inside the content zone, stopping before the footer),
per-screen unit sizes, lazy loading near the viewport, slots completely
invisible until an ad fills and never disappearing after, print hides
ads. Privacy Policy already carries the Adsterra cookies disclosure and
opt-out links.

To turn ads on (owner's Chrome, Adsterra account):

1. List `homerepairhow.web.app` as a website in Adsterra (adult ads OFF,
   no popunder).
2. Create units: leaderboard 320x50 (mobile), 468x60 (tablet),
   728x90 (desktop); native banner; box 300x250; rails 160x600 (left)
   and 160x300 (right).
3. Paste each unit's code into `lib/site-config.ts` ->
   `ads.adsterra.units.<unit>.<mobile|tablet|desktop>` and set
   `ads.adsterra.enabled: true`. Native is responsive — the same code
   can go in all three sizes.
4. Rebuild, redeploy, and live-check fill at mobile/tablet/desktop.
   Save every unit ID/code back into this README so the panel never has
   to be reopened to fetch them.

While `enabled` is `false` (or a code is empty), **no ad script loads
and slots render nothing** — zero layout shift.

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

## Firebase login (code ready, console setup pending)

Optional accounts: Google + Email/Password sign-in and a `/profile/`
page (account info only). No save/bookmark option, no Firestore, no
reader database. Guides are fully usable without an account. While
`lib/firebase-config.ts` is empty, login UI is hidden.

Console setup (owner's Chrome, project `homerepairhow`):

1. Project settings > Your apps > add a **Web app**, copy its config
   into `lib/firebase-config.ts` (`FIREBASE_CONFIG`).
2. Authentication > Sign-in method: enable **Google** and
   **Email/Password**.
3. Authentication > Settings > Authorized domains: confirm
   `homerepairhow.web.app` and `homerepairhow.firebaseapp.com` are
   listed (add `localhost` for local testing).
4. Rebuild + redeploy hosting, then test: sign up with full name,
   check `/profile/`, delete a test account.

Firebase Analytics is intentionally not initialized. Analytics config
in `lib/site-config.ts` stays off unless the owner orders it (update
Privacy Policy + consent first).

## Add affiliate links (after program approval only)

No affiliate links are live in v1; product names are generic. After
approval (Amazon Associates, Home Depot, Lowe's, etc.):

1. Add links only next to products genuinely useful for that step.
2. Keep the disclosure line next to the links (already in the guide
   template) and list the programs on the Affiliate Disclosure page.
3. Never claim to have tested a product you have not tested.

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
| 3 | Adsterra listing for homerepairhow.web.app + unit codes + enable flag | `lib/site-config.ts` → `ads.adsterra` (see Adsterra section above) |
| 3b | Firebase console setup: web app config + Auth providers (no Firestore) | `lib/firebase-config.ts` (see Firebase section above) |
| 4 | Analytics measurement ID + enable flag (optional; update Privacy Policy + consent first) | `lib/site-config.ts` → `analytics` |
| 5 | Affiliate links + program names (only after program approval) | guide data in `lib/guides.ts`, `app/affiliate-disclosure/page.tsx` |
| 6 | **Keyword validation:** check all 10 topics in Google Keyword Planner; only keep topics with reasonable volume/CPC. No volume is verified yet | owner task |
| 7 | Legal review of Privacy Policy and Terms of Use | owner / lawyer |
| 8 | Qualified-person content review (licensed tradesperson per category) | owner task — biggest risk on this site is wrong or dangerous advice |
| 9 | Author details review on About page (name/background are filled honestly: software developer, not a licensed contractor — confirm wording) | `lib/site-config.ts` → `author`, `app/about/page.tsx` |

## Project structure

```
app/                  Routes (home, guides/[slug], category/[slug],
                      about, editorial-policy, contact, privacy-policy,
                      terms, disclaimer, affiliate-disclosure, 404,
                      sitemap.ts, robots.ts)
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
