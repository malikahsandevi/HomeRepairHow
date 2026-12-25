# HomeRepairHow — Redesign Round (2026-12-25)

Owner rejected the v1 design (looked like services, style copied from
Debtvia, standard mistakes repeated). This round rebuilt the design
completely; content, URLs, slugs, meta, schema and sitemap are unchanged.
Committed locally only — parent pushes and deploys.

**New design:** "workshop manual / repair handbook" — cream paper,
ink-green text, safety-orange accent, deep-green secondary, blueprint
dotted grid, dashed cut-lines, mono spec labels, stamp badges, Fraunces
serif headings + Inter + IBM Plex Mono. Light and dark themes via a
single header icon button (diagonal sun/moon swap, persisted).

**Home is guides-first:** handbook cover, "What's broken?" live finder
(search + problem chips + chapter tabs + empty state), numbered guide
index (01–10 table of contents with time/difficulty meter/reviewed
date), featured guide spread, "How every guide works", chapters ledger,
trust strip. No service cards or services language anywhere.

**Defects fixed:** all visible placeholders/owner notes removed (real
contact email malikahsandevi@gmail.com with mailto + copy button, no
fake form; legal pages rewritten as clean final copy); native
<details> FAQ replaced with a custom one-open accordion; one uniform
container width on every page (measured edges align); whole-site audit
at 320/360/375/768/1024/1280/1920 — zero horizontal overflow; mobile
menu closes on outside click, Escape and link click; custom focus
ring, scrollbars, selection, checkboxes; guide pages print as a clean
checklist sheet (repeating @page header/footer, no nav/footer, light
colors) with a "Print checklist" button.

**Verification:** build clean; `npm run verify` passes (870 internal
links, 22 unique titles/descriptions, 35 JSON-LD blocks, 22 sitemap
URLs, template order on all 10 guides, placeholder/details grep = 0);
headless screenshots home/guide/contact at 375/768/1280 + dark theme +
mobile menu inspected; print PDF checked page by page (4 pages).

Still owner items (README only, nothing rendered): keyword validation,
custom domain, legal review + entity details, qualified-person content
review, AdSense/affiliate approvals.

---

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
