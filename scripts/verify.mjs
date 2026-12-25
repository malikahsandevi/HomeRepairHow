/**
 * HomeRepairHow verification battery.
 * Crawls the static export in out/ and checks:
 *  - every internal link resolves to a real file
 *  - no orphan pages (every page except 404 is in sitemap.xml)
 *  - unique <title> and meta description per page
 *  - exactly one <h1> per page
 *  - canonical tag on every page, matching the SITE_URL placeholder
 *  - each guide has all 10 template sections in order
 *  - each guide has >= 2 external source links
 *  - every JSON-LD block parses as valid JSON
 *  - robots.txt + sitemap.xml present and consistent
 *  - no ad/analytics scripts while disabled
 *  - page weight report
 * Run after `npm run build`:  npm run verify
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const OUT = new URL('../out', import.meta.url).pathname;
const SITE_URL = 'https://homerepairhow.web.app';
const SECTION_ORDER = [
  'title', 'safety', 'short-answer', 'diagnosis', 'tools', 'time-difficulty', 'steps',
  'call-professional', 'common-mistakes', 'sources', 'faq',
];

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const allFiles = walk(OUT);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));
const failures = [];
const notes = [];
const fail = (msg) => failures.push(msg);

function routeOf(file) {
  let r = '/' + relative(OUT, file).replace(/\\/g, '/');
  if (r.endsWith('/index.html')) r = r.slice(0, -'index.html'.length);
  return r;
}
const routes = new Map(htmlFiles.map((f) => [routeOf(f), f]));

function resolveInternal(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) return true;
  const candidates = [
    join(OUT, clean),
    join(OUT, clean, 'index.html'),
    join(OUT, clean.replace(/\/$/, '') + '.html'),
  ];
  return candidates.some((c) => existsSync(c) && statSync(c).isFile());
}

const titles = new Map();
const descriptions = new Map();
let internalLinks = 0;
let jsonLdBlocks = 0;
const guideSources = new Map();
const blogSources = new Map();
const pageWeights = [];

const NOT_FOUND_ROUTES = new Set(['/404.html', '/404/', '/_not-found/']);
for (const [route, file] of routes) {
  const isNotFound = NOT_FOUND_ROUTES.has(route);
  const html = readFileSync(file, 'utf8');
  pageWeights.push({ route, kb: Math.round(statSync(file).size / 1024) });

  // title / description uniqueness
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!title) fail(`${route}: missing <title>`);
  else if (!isNotFound && titles.has(title)) fail(`${route}: duplicate title "${title}" (also ${titles.get(title)})`);
  else if (!isNotFound) titles.set(title, route);

  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!desc) fail(`${route}: missing meta description`);
  else if (!isNotFound && descriptions.has(desc)) fail(`${route}: duplicate meta description (also ${descriptions.get(desc)})`);
  else if (!isNotFound) descriptions.set(desc, route);

  // one H1
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${route}: expected exactly 1 <h1>, found ${h1s}`);

  // canonical (404 is exempt — Next does not emit one for not-found)
  if (!isNotFound) {
    const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
    if (!canonical) fail(`${route}: missing canonical tag`);
    else if (!canonical.startsWith(SITE_URL)) fail(`${route}: canonical ${canonical} does not start with ${SITE_URL}`);
    else if (canonical !== SITE_URL + route) fail(`${route}: canonical ${canonical} != ${SITE_URL + route}`);
  }

  // social cards: OG image + Twitter card on every indexable page
  if (!isNotFound) {
    if (!html.includes(`property="og:image" content="${SITE_URL}/og.png"`)) {
      fail(`${route}: missing absolute og:image`);
    }
    if (!html.includes('name="twitter:card" content="summary_large_image"')) {
      fail(`${route}: missing twitter summary_large_image card`);
    }
  }
  // guides carry HowTo structured data
  if (route.startsWith('/guides/') && !html.includes('"@type":"HowTo"')) {
    fail(`${route}: missing HowTo JSON-LD`);
  }

  // internal links resolve
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    internalLinks++;
    if (!resolveInternal(m[1])) fail(`${route}: broken internal link ${m[1]}`);
  }

  // JSON-LD parses
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    jsonLdBlocks++;
    try {
      JSON.parse(m[1]);
    } catch {
      fail(`${route}: invalid JSON-LD block`);
    }
  }

  // Google Tag Manager (owner container GTM-N4GLC7P2, 2026-12-25):
  // exactly one container script + one noscript iframe per page,
  // dataLayer initialised before the container loads. Direct GA /
  // AdSense scripts stay banned — tags belong inside GTM.
  // Count real tags/snippets only — the RSC flight payload repeats
  // the markup escaped, which must not count as a second injection.
  const gtmScripts = [
    ...html.matchAll(/\(window,document,'script','dataLayer','GTM-N4GLC7P2'\);<\/script>/g),
  ].length;
  const gtmNoscripts = [
    ...html.matchAll(/<iframe src="https:\/\/www\.googletagmanager\.com\/ns\.html\?id=GTM-N4GLC7P2"/g),
  ].length;
  if (gtmScripts !== 1) fail(`${route}: expected 1 GTM snippet, found ${gtmScripts}`);
  if (gtmNoscripts !== 1) fail(`${route}: expected 1 GTM noscript iframe, found ${gtmNoscripts}`);
  const dataLayerAt = html.indexOf("w[l]=w[l]||[];w[l].push({'gtm.start'");
  const gtmAt = html.indexOf('googletagmanager.com/gtm.js?id=');
  if (dataLayerAt === -1 || gtmAt === -1 || dataLayerAt > gtmAt)
    fail(`${route}: dataLayer init missing or after GTM script`);
  if (/adsbygoogle|google-analytics\.com|gtag\/js/.test(html)) {
    fail(`${route}: direct ad/analytics script present (tags belong in GTM)`);
  }

  // no visible placeholders / owner notes / native details UI
  for (const banned of [
    '[contact', '[legal', '[business', '[jurisdiction', '[placeholder',
    'Owner note', 'Not connected yet', 'not connected yet', '<details',
    'malikahsandevi@gmail.com', 'mailto:',
    'example.com',
    // owner order: no save/bookmark option anywhere
    'Save guide', 'Saved guides', 'href="/saved/"',
    // owner order 2026-12-25: Contact + Affiliate Disclosure pages removed
    'href="/contact/"', 'href="/affiliate-disclosure/"',
  ]) {
    if (html.includes(banned)) fail(`${route}: banned rendered text "${banned}"`);
  }

  // guide template checks
  if (route.startsWith('/guides/')) {
    const sections = [...html.matchAll(/data-section="([^"]+)"/g)].map((m) => m[1]);
    if (JSON.stringify(sections) !== JSON.stringify(SECTION_ORDER)) {
      fail(`${route}: template sections out of order: ${sections.join(', ')}`);
    }
    const sourcesBlock = html.split('data-section="sources"')[1]?.split('data-section=')[0] ?? '';
    const sourceLinks = [...sourcesBlock.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
    if (sourceLinks.length < 2) fail(`${route}: only ${sourceLinks.length} source links`);
    guideSources.set(route, sourceLinks);
    if (!/Last reviewed:/.test(html)) fail(`${route}: missing last-reviewed date`);
    if (!/Safety first/.test(html)) fail(`${route}: missing safety box`);
    // depth layer: diagnosis table + decision flowchart on every guide
    if (!/Which cause is yours\?/.test(html)) fail(`${route}: missing diagnosis section`);
    if (!/Decision point/.test(html)) fail(`${route}: missing decision flowchart`);
    if (!/Before you start:/.test(html)) fail(`${route}: missing before-you-start panel`);
    const stepLinks = [...html.matchAll(/href="#step-(\d+)"/g)].map((m) => Number(m[1]));
    if (stepLinks.length < 3) fail(`${route}: only ${stepLinks.length} diagnosis step links`);
    for (const n of stepLinks) {
      if (!html.includes(`id="step-${n}"`)) fail(`${route}: diagnosis links missing step ${n}`);
    }
  }
  // blog post checks
  if (route.startsWith('/blog/') && route !== '/blog/') {
    const sourcesBlock = html.split('id="sources"')[1] ?? '';
    const sourceLinks = [...sourcesBlock.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
    if (sourceLinks.length < 2) fail(`${route}: only ${sourceLinks.length} source links`);
    blogSources.set(route, sourceLinks);
    if (!/Source-verified/.test(html)) fail(`${route}: missing Source-verified stamp`);
    if (!/Content verified against/.test(html)) fail(`${route}: missing content-verified line`);
    if (!/When to call a professional/.test(html)) fail(`${route}: missing call-a-pro box`);
    if (!html.includes('"@type":"BlogPosting"')) fail(`${route}: BlogPosting schema missing`);
    if (!html.includes('"@type":"BreadcrumbList"')) fail(`${route}: BreadcrumbList schema missing`);
  }
}

// sitemap + robots consistency, orphan check
const sitemapPath = join(OUT, 'sitemap.xml');
const robotsPath = join(OUT, 'robots.txt');
if (!existsSync(sitemapPath)) fail('sitemap.xml missing');
if (!existsSync(robotsPath)) fail('robots.txt missing');
let sitemapUrls = [];
if (existsSync(sitemapPath)) {
  const xml = readFileSync(sitemapPath, 'utf8');
  sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const u of sitemapUrls) {
    if (!u.startsWith(SITE_URL)) fail(`sitemap URL not under SITE_URL: ${u}`);
    const route = u.slice(SITE_URL.length) || '/';
    if (!routes.has(route)) fail(`sitemap URL has no page: ${u}`);
  }
  for (const route of routes.keys()) {
    if (NOT_FOUND_ROUTES.has(route) || route === '/profile/') continue;
    if (!sitemapUrls.includes(SITE_URL + route)) fail(`orphan page not in sitemap: ${route}`);
  }
}
if (existsSync(robotsPath)) {
  const robots = readFileSync(robotsPath, 'utf8');
  if (!robots.includes(`${SITE_URL}/sitemap.xml`)) fail('robots.txt does not reference the sitemap URL');
}

// schema presence spot checks
const home = readFileSync(routes.get('/'), 'utf8');
if (!home.includes('"@type":"Organization"')) fail('home: Organization schema missing');
for (const route of guideSources.keys()) {
  const html = readFileSync(routes.get(route), 'utf8');
  for (const t of ['Article', 'BreadcrumbList', 'FAQPage']) {
    if (!html.includes(`"@type":"${t}"`)) fail(`${route}: ${t} schema missing`);
  }
}

// cache system: service worker shipped, versioned, ads/auth excluded
const swPath = join(OUT, 'sw.js');
if (!existsSync(swPath)) fail('sw.js missing from export (cache system)');
else {
  const sw = readFileSync(swPath, 'utf8');
  if (!/hrh-v\d+/.test(sw)) fail('sw.js: versioned cache name missing');
  if (!sw.includes("url.origin !== self.location.origin"))
    fail('sw.js: cross-origin (ads/auth) exclusion missing');
  if (sw.includes("'/saved/'")) fail('sw.js: precaches removed /saved/ route');
}
if (routes.has('/saved/')) fail('/saved/ route still exists (save option removed by owner)');
// languages: 40+ picker present, translate script stays lazy (never
// in static HTML), mount point shipped on every page via layout
const langSource = readFileSync(new URL('../lib/languages.ts', import.meta.url).pathname, 'utf8');
const langCount = [...langSource.matchAll(/\{ code: '/g)].length;
if (langCount < 44) fail(`languages: expected 44+ picker languages, found ${langCount}`);
notes.push(`Picker languages: ${langCount}`);
for (const [route, file] of routes) {
  const html = readFileSync(file, 'utf8');
  if (!html.includes('id="google_translate_element"'))
    fail(`${route}: translate element mount point missing`);
  if (!html.includes('aria-label="Choose language"'))
    fail(`${route}: language picker button missing`);
  if (html.includes('translate.google.com/translate_a/element.js'))
    fail(`${route}: translate script in static HTML (must stay lazy-loaded)`);
}
const homeHtml = readFileSync(routes.get('/'), 'utf8');
if (!homeHtml.includes('id="hrh-loader"')) fail('home: branded loader markup missing');
if (!homeHtml.includes('Opening the handbook')) fail('home: loader label missing');

pageWeights.sort((a, b) => b.kb - a.kb);
notes.push(`HTML pages: ${routes.size} (incl. 404)`);
notes.push(`Internal links checked: ${internalLinks}`);
notes.push(`Unique titles: ${titles.size}, unique descriptions: ${descriptions.size}`);
notes.push(`JSON-LD blocks parsed: ${jsonLdBlocks}`);
notes.push(`Sitemap URLs: ${sitemapUrls.length}`);
notes.push(`Guides checked: ${guideSources.size}, source links total: ${[...guideSources.values()].flat().length}`);
notes.push(`Blog posts checked: ${blogSources.size}, source links total: ${[...blogSources.values()].flat().length}`);
if (blogSources.size !== 32) fail(`expected 32 blog posts, found ${blogSources.size}`);
notes.push(`Heaviest page: ${pageWeights[0].route} ${pageWeights[0].kb} KB; lightest: ${pageWeights.at(-1).route} ${pageWeights.at(-1).kb} KB`);
const totalKb = Math.round(allFiles.reduce((s, f) => s + statSync(f).size, 0) / 1024);
notes.push(`Total export size: ${totalKb} KB across ${allFiles.length} files`);

console.log(notes.join('\n'));
if (failures.length) {
  console.error(`\nFAILURES (${failures.length}):`);
  for (const f of failures) console.error(' - ' + f);
  process.exit(1);
}
console.log('\nAll verification checks passed.');
