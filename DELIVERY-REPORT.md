# HomeRepairHow v1 — Delivery Report

Date: 2026-12-25. Status: **built and checked locally. Not deployed.**
No domain bought, no accounts created, no ads enabled, no live affiliate
links.

## What was built

Next.js (App Router) + TypeScript + Tailwind CSS + Lucide icons, static
export (`output: 'export'`) — same stack/versions as Debtvia (Next.js
16.5.3, React 19.3.1, Tailwind 4.3.5). No server, database, accounts,
comments, login, or newsletter. No browser storage. All copy in English.

**22 pages:** Home; 10 guides; 4 category pages (Plumbing 4, Walls and
Drywall 2, Doors and Hardware 2, Electrical 2 — no Outdoor category, per
brief); About; Editorial Policy; Contact (form clearly marked not
connected, placeholder email); Privacy Policy; Terms of Use; Disclaimer;
Affiliate Disclosure; 404.

**10 guides:** fix a running toilet, unclog a sink drain, unclog a toilet,
replace a shower head, patch a small hole in drywall, recaulk a bathtub,
fix a squeaky door, fix a loose door handle, reset a GFCI outlet, replace
a smoke alarm battery (with 10-year alarm replacement guidance).

Every guide follows the 11-section template in exact order: title +
last-reviewed date (2026-12-25) → safety warning box → short answer →
tools/materials (+ affiliate disclosure line) → time/difficulty →
numbered steps → when to call a professional → common mistakes → sources
(≥2, official/manufacturer/government only) → affiliate disclosure → FAQ
(4 each). Content written from scratch in plain American English; no
invented statistics, prices, quotes, reviews, or credentials; no live-
circuit, gas-line, or load-bearing-wall advice. Author stated honestly:
Ahsan Ali, software developer, explicitly not a licensed contractor.

Single config file `lib/site-config.ts`: SITE_URL placeholder
`https://homerepairhow.example.com` (TODO marked), `adsEnabled: false`
with empty AdSense ID, analytics off with empty ID, contact email /
legal entity / address / jurisdiction placeholders. While disabled, no
ad or analytics script is rendered.

SEO: unique meta title + description per page, canonical tags,
`sitemap.xml` (22 URLs), `robots.txt`, Article + BreadcrumbList + FAQ
JSON-LD on guides, Organization JSON-LD on home, one H1 per page,
semantic HTML, consistent container width, Lucide icons, mobile menu
closes on outside click/Escape.

## Verification results (all run, numbers recorded)

- `npm run build`: **succeeded** — 26 routes generated (22 content pages
  + 404 variants + sitemap/robots), TypeScript clean.
- `npm run verify` (scripts/verify.mjs, crawls `out/`): **all checks
  passed** —
  - 697 internal links checked, **0 broken**
  - 22 unique titles, 22 unique meta descriptions, exactly 1 H1 per page
  - canonical on every page, matching SITE_URL placeholder + route
  - all 10 guides: 11 template sections present **in order**, safety box
    + last-reviewed date present, 22 source links total (≥2 per guide)
  - 35 JSON-LD blocks, all parse as valid JSON; Article/BreadcrumbList/
    FAQ present on every guide, Organization on home
  - sitemap.xml (22 URLs) + robots.txt present and consistent; **no
    orphan pages** (every page except 404 is in the sitemap)
  - **no ad/analytics scripts** in output while disabled
  - page weight: heaviest HTML page 96 KB, lightest 28 KB; total export
    3,500 KB across 133 files (includes Next.js JS chunks)
- Source URLs: all **20 unique external source URLs return HTTP 200**
  (checked with curl; EPA WaterSense, CPSC, USFA, NFPA, Kohler, American
  Standard, Moen, RIDGID, USG, DAP, Schlage, Kwikset, WD-40, Leviton).
  One RIDGID product page returned 403 to curl, so the guide cites
  RIDGID's official instruction PDF instead (HTTP 200).
- Clean-extraction test: zip extracted to a fresh folder, `npm install`
  + `npm run build` + `npm run verify` from the zip alone — **all passed**.
- Screenshots rendered with headless Chromium and inspected: home +
  guide at **375px, 768px, and 1280px** — no horizontal overflow, no
  overlap, consistent container edges, readable type. Files in
  `screenshots/`.

## Placeholders / open owner items (launch blockers)

1. **Keyword validation** — owner to check all 10 topics in Google
   Keyword Planner. No search volume is verified; guides are built ready
   but launch waits on this check.
2. Custom domain (brief: do not ship on a free subdomain) → one config
   value in `lib/site-config.ts`.
3. Contact email + connect (or remove) the contact form.
4. Legal entity, business address, jurisdiction + lawyer review of
   Privacy Policy / Terms.
5. **Qualified-person content review** before launch — the biggest risk
   on this site is wrong or dangerous advice.
6. AdSense ID + enable (only after approval); analytics ID (optional,
   with Privacy Policy update + consent handling first).
7. Affiliate links + program names (only after program approval).
8. Owner review of About page / author wording.

Full placeholder table with file locations is in `README.md`.

## Assumptions

- Author = Ahsan Ali, software developer (honest byline per brief).
- Light theme only; system font stack (fast, no webfont download).
- Contact form shown disabled and clearly labeled "not connected yet"
  rather than fake-sending.
- Affiliate disclosure appears both as a line near the tools list and as
  its own template section before the FAQ.
- Footer year fixed at 2026 (build year) for a deterministic static
  export.

## Package

- Source: `~/workspace/homerepairhow-site/` (includes `out/` export,
  README, this report, screenshots; excludes `node_modules/` and
  `.next/`)
- Zip: `~/workspace/your_files/HomeRepairHow-v1.zip`
