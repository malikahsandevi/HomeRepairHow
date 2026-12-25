# HomeRepairHow — v1

Static, fast, mobile-friendly home repair how-to site for US homeowners and
renters. Built with **Next.js (App Router) + TypeScript + Tailwind CSS +
Lucide icons**, exported as a fully static site (`output: 'export'`). No
server, no database, no accounts, no comments, no login, no newsletter.

> **Launch status:** this package is built and checked locally. It is **not
> deployed**, has **no domain yet**, **no ads**, and **no live affiliate
> links**. Launch waits on the owner items in the Placeholders list below —
> most importantly Keyword Planner validation of the 10 topics (no search
> volume has been verified yet), a custom domain, legal review, and a
> qualified-person content review.

## What's inside

- **Home** — intro, 4 categories, all 10 guides
- **10 guides** — Plumbing (running toilet, unclog sink, unclog toilet,
  replace shower head), Walls and Drywall (patch drywall, recaulk bathtub),
  Doors and Hardware (squeaky door, loose door handle), Electrical (reset
  GFCI outlet, smoke alarm battery)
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
Open Graph URLs. Per the brief, do not ship on a free default subdomain —
use a custom domain.

## Turn on AdSense (one place, after approval only)

In `lib/site-config.ts`:

```ts
ads: {
  adsEnabled: true,
  adsensePublisherId: 'ca-pub-XXXXXXXXXXXXXXXX',
},
```

While `adsEnabled` is `false`, **no ad script loads anywhere**. Do not
enable ads before AdSense approval. When you do, update the Privacy
Policy and Affiliate Disclosure pages first, and add consent handling if
you serve EU visitors.

Analytics works the same way (`analytics.enabled` + `measurementId` in
the same file) and is off by default. The site currently collects no
personal data and uses no browser storage.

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

## PLACEHOLDERS — owner must fill in before launch

| # | Item | Where |
|---|------|-------|
| 1 | Custom domain (replace `https://homerepairhow.example.com`) | `lib/site-config.ts` → `siteUrl` |
| 2 | Contact email (replace `[contact-email]`); connect the contact form to a real handler or remove it | `lib/site-config.ts` → `contactEmail`, `app/contact/page.tsx` |
| 3 | Legal entity name, business address, jurisdiction | `lib/site-config.ts` → `legalEntity`, `businessAddress`, `jurisdiction` |
| 4 | AdSense publisher ID + enable flag (only after approval) | `lib/site-config.ts` → `ads` |
| 5 | Analytics measurement ID + enable flag (optional; update Privacy Policy + consent first) | `lib/site-config.ts` → `analytics` |
| 6 | Affiliate links + program names (only after program approval) | guide data in `lib/guides.ts`, `app/affiliate-disclosure/page.tsx` |
| 7 | **Keyword validation:** check all 10 topics in Google Keyword Planner; only keep topics with reasonable volume/CPC. No volume is verified yet | owner task — guides are built ready, launch waits on this |
| 8 | Legal review of Privacy Policy and Terms of Use | owner / lawyer |
| 9 | Qualified-person content review (licensed tradesperson per category) before launch | owner task — biggest risk on this site is wrong or dangerous advice |
| 10 | Author details review on About page (name/background are filled honestly: software developer, not a licensed contractor — confirm wording) | `lib/site-config.ts` → `author`, `app/about/page.tsx` |

## Project structure

```
app/                  Routes (home, guides/[slug], category/[slug],
                      about, editorial-policy, contact, privacy-policy,
                      terms, disclaimer, affiliate-disclosure, 404,
                      sitemap.ts, robots.ts)
components/           Header (mobile menu), Footer, GuideCard, JsonLd,
                      StaticPage
lib/guides.ts         All guide + category content (typed data)
lib/site-config.ts    Domain, contact, ads, analytics, legal placeholders
scripts/verify.mjs    Verification battery for the static export
public/favicon.svg
out/                  Static export (generated by npm run build)
```
