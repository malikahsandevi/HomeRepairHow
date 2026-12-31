import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck,
  ClipboardList,
  ListChecks,
  PhoneCall,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import GuideFinder from '@/components/GuideFinder';
import { BlogCard } from '@/components/BlogFinder';
import { blogPosts } from '@/lib/blog';
import GuideVisual from '@/components/GuideVisual';
import { GuideBadge, TipBadge } from '@/components/ContentBadge';
import JsonLd from '@/components/JsonLd';
import { categoryIcons } from '@/components/category-icons';
import { formatDate, formatDateShort } from '@/components/GuideRow';
import { toIndexItem } from '@/lib/index-items';
import { activeCategories, getCategory, getGuide, guides, guidesInCategory } from '@/lib/guides';
import { getGuideDepth } from '@/lib/guide-depth';
import { siteConfig } from '@/lib/site-config';
import { socialCards } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'HomeRepairHow — Step-by-Step Home Repair Guides',
  description:
    'Safety-first, step-by-step home repair guides for US homeowners and renters: toilets, drains, drywall, doors, GFCI outlets, and smoke alarms.',
  alternates: { canonical: '/' },
  ...socialCards(
    'HomeRepairHow — Step-by-Step Home Repair Guides',
    'Safety-first, step-by-step home repair guides for US homeowners and renters: toilets, drains, drywall, doors, GFCI outlets, and smoke alarms.',
    '/',
  ),
};

export default function HomePage() {
  const items = guides.map((g) => toIndexItem(g.slug));
  const categories = activeCategories();
  const featured = getGuide('fix-a-running-toilet')!;
  const featuredItem = toIndexItem(featured.slug);
  const featuredDepth = getGuideDepth(featured.slug);
  const latestReview = guides.map((g) => g.updated).sort().at(-1)!;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: siteConfig.name,
          url: `${siteConfig.siteUrl}/`,
          description: siteConfig.description,
          founder: { '@type': 'Person', name: siteConfig.author.name },
          logo: `${siteConfig.siteUrl}/og.png`,
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteConfig.name,
          url: `${siteConfig.siteUrl}/`,
          description: siteConfig.description,
          inLanguage: 'en-US',
          publisher: { '@type': 'Organization', name: siteConfig.name, url: `${siteConfig.siteUrl}/` },
        }}
      />

      {/* Handbook cover */}
      <section className="dotgrid border-b border-dashed border-linestrong">
        <div className="wrap grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className="stamp text-accentdark">
                <ShieldAlert size={13} aria-hidden /> Safety first
              </span>
              <span className="spec text-muted">A handbook, not a service</span>
            </div>
            <h1 className="mt-5 font-display text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-ink sm:text-6xl">
              Fix it yourself,
              <br />
              <span className="text-accentdark italic">step by step.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink2">
              Plain-English repair guides for US homeowners and renters — what is likely wrong,
              the tools to gather, the steps in order, and the exact point where you should stop
              and call a licensed professional. No booking, no sales pitch: just the guide.
            </p>
            <dl className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-dashed divide-linestrong border-y border-dashed border-linestrong">
              {[
                [`${guides.length}`, 'Step-by-step guides'],
                [`${blogPosts.length}`, 'Repair tips (blog)'],
                [formatDateShort(latestReview).replace(', 2026', ''), 'Last reviewed'],
              ].map(([value, label]) => (
                <div key={label} className="px-4 py-3 first:pl-0">
                  <dt className="spec order-2 text-muted">{label}</dt>
                  <dd className="m-0 font-display text-xl font-semibold whitespace-nowrap text-ink sm:text-2xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="panel relative m-0 min-w-0 overflow-hidden">
            <span className="stamp absolute top-4 right-4 z-10 bg-card text-green">
              Inside this manual
            </span>
            <div className="dotgrid bg-paper2 px-4 pt-5 sm:px-6">
              <GuideVisual slug="fix-a-running-toilet" />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-dashed border-linestrong px-5 py-3">
              <span className="spec text-muted">Fig. 01 — Inside a toilet tank</span>
              <Link
                href="/guides/fix-a-running-toilet/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accentdark no-underline hover:underline hover:underline-offset-4"
              >
                Open the guide <ArrowRight size={15} aria-hidden />
              </Link>
            </figcaption>
            <div className="grid grid-cols-3 divide-x divide-dashed divide-linestrong border-t border-dashed border-linestrong">
              {[
                ['unclog-a-sink-drain', 'Sink drain'],
                ['reset-a-gfci-outlet', 'GFCI outlet'],
                ['replace-a-smoke-alarm-battery', 'Smoke alarm'],
              ].map(([slug, label]) => (
                <Link
                  key={slug}
                  href={`/guides/${slug}/`}
                  className="group block bg-card px-2.5 pt-2.5 pb-2 no-underline transition-colors hover:bg-accentsoft"
                >
                  <GuideVisual slug={slug} variant="thumb" decorative />
                  <span className="spec mt-1 block text-center text-muted group-hover:text-accentdark">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
          </figure>
        </div>
      </section>

      {/* Two content types, kept apart */}
      <section className="wrap pt-10" aria-label="Guides and repair tips explained">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="panel p-5 sm:p-6" style={{ borderLeft: '6px solid var(--green)' }}>
            <GuideBadge />
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Guides — the handbook</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {guides.length} deep, step-by-step fixes: safety warning, diagnosis, tools
              checklist, numbered steps, and when to call a pro.
            </p>
            <Link href="#guide-index" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-green no-underline hover:underline hover:underline-offset-4">
              Browse all guides <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
          <div className="rounded-2xl border border-accent bg-accentsoft p-5 sm:p-6">
            <TipBadge />
            <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Repair Tips — the blog</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink2">
              {blogPosts.length} short blog articles for small jobs and warning signs —
              a quick read, not a full step-by-step fix.
            </p>
            <Link href="/blog/" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accentdark no-underline hover:underline hover:underline-offset-4">
              Read the repair tips blog <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <div className="pt-10">
        <GuideFinder
          items={items}
          categories={categories.map((c) => ({
            slug: c.slug,
            name: c.name,
            count: guidesInCategory(c.slug).length,
          }))}
        />
      </div>

      <div className="wrap">
        <AdSlot unit="leaderboard" />
      </div>

      {/* Featured guide spread */}
      <section className="wrap mt-14" aria-label="Featured guide">
        <div className="panel grid overflow-hidden lg:grid-cols-2">
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <GuideBadge label="Featured guide" />
              <span className="spec text-muted">
                No. {String(featuredItem.index + 1).padStart(2, '0')} · {featuredItem.categoryName}
              </span>
              <span className="stamp text-green">
                <BookOpenCheck size={13} aria-hidden /> Source-verified
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-3 leading-relaxed text-ink2">{featured.shortAnswer}</p>

            {/* At a glance */}
            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-linestrong">
              {[
                ['Time', featured.time],
                ['Difficulty', featured.difficulty],
                ['Tools to gather', `${featured.tools.length} items`],
                ['Safety first', 'Water shutoff first'],
              ].map(([label, value]) => (
                <div key={label} className="bg-card px-4 py-3">
                  <dt className="spec text-muted">{label}</dt>
                  <dd className="mt-0.5 font-display text-base font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            {/* Mini diagnosis */}
            {featuredDepth && (
              <div className="mt-6">
                <p className="spec text-muted">Which cause is yours?</p>
                <ul className="mt-2 divide-y divide-dashed divide-line">
                  {featuredDepth.diagnosis.slice(0, 3).map((row) => (
                    <li key={row.symptom}>
                      <Link
                        href={`/guides/${featured.slug}/#step-${row.step}`}
                        className="group flex items-center justify-between gap-3 py-2.5 no-underline"
                      >
                        <span className="min-w-0 text-sm text-ink2">
                          <span className="font-medium text-ink group-hover:text-accentdark">{row.symptom}</span>
                          <span className="text-muted"> — {row.cause}</span>
                        </span>
                        <span className="spec flex-none rounded-full border border-linestrong bg-paper2 px-2 py-0.5 text-accentdark">
                          Step {row.step}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tools preview */}
            <div className="mt-5">
              <p className="spec flex items-center gap-1.5 text-muted">
                <Wrench size={13} aria-hidden /> In the toolbox
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {featured.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-linestrong bg-paper2 px-2.5 py-1 text-xs font-medium text-ink2"
                  >
                    {tool.split(' (')[0].split(',')[0]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
              <Link href={`/guides/${featured.slug}/`} className="btn-primary">
                Read the full guide <ArrowRight size={17} aria-hidden />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted">
                <CalendarCheck size={15} aria-hidden /> Reviewed {formatDate(featured.updated)}
              </span>
            </div>
          </div>
          <div className="border-t border-dashed border-linestrong bg-paper2 p-6 sm:p-8 lg:border-t-0 lg:border-l">
            <figure className="dotgrid m-0 overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-card px-3 pt-3">
              <GuideVisual slug={featured.slug} />
              <figcaption className="spec border-t border-dashed border-linestrong px-2 py-2.5 text-muted">
                Fig. 01 — Know the parts before you touch anything
              </figcaption>
            </figure>
            <p className="spec mt-6 text-muted">First steps in the guide</p>
            <ol className="mt-4 space-y-4">
              {featured.steps.slice(0, 3).map((step, i) => (
                <li key={step.heading} className="flex gap-4">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full border-[1.5px] border-ink bg-card font-mono text-sm font-bold text-ink tabular-nums">
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold text-ink">
                      {step.heading}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-sm leading-relaxed text-muted">
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="spec mt-5 text-muted">
              + {featured.steps.length - 3} more steps · tools checklist · safety box
            </p>
          </div>
        </div>
      </section>

      <div className="wrap">
        <AdSlot unit="native" />
      </div>

      {/* How every guide works */}
      <section className="wrap mt-14" aria-label="How every guide works">
        <p className="spec text-accentdark">The same order, every time</p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-ink">How every guide works</h2>
        <div className="panel mt-6 grid divide-y divide-dashed divide-linestrong sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {[
            {
              icon: ShieldAlert,
              title: 'Safety first',
              text: 'Shutoffs and warnings at the top, before any tool comes out.',
            },
            {
              icon: ClipboardList,
              title: 'Tools list',
              text: 'Everything to gather first, as a checklist you can tick off.',
            },
            {
              icon: ListChecks,
              title: 'Numbered steps',
              text: 'Short, specific steps in the order you actually do them.',
            },
            {
              icon: PhoneCall,
              title: 'When to call a pro',
              text: 'Clear stop conditions — panel work, gas, and structure are never DIY here.',
            },
          ].map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="p-6 sm:border-dashed sm:border-linestrong sm:odd:border-r lg:border-r lg:last:border-r-0"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-accentsoft text-accentdark">
                  <Icon size={20} aria-hidden />
                </span>
                <span className="font-mono text-sm font-bold text-muted tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="wrap">
        <AdSlot unit="box" />
      </div>

      {/* Chapters — balanced cards, no empty panel space */}
      <section className="wrap mt-14" aria-label="Guide chapters">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="spec text-accentdark">Chapters</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-ink">
              Browse guides by chapter
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Four chapters, every guide in the same safety-first order — pick the part of the
              house that is broken and start there.
            </p>
          </div>
          <p className="spec rounded-[5px] border-[1.5px] border-ink bg-accentsoft px-3 py-2 text-accentdark">
            {guides.length} guides in {categories.length} chapters
          </p>
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {categories.map((c, i) => {
            const Icon = categoryIcons[c.slug];
            const list = guidesInCategory(c.slug);
            return (
              <article key={c.slug} className="panel flex h-full flex-col overflow-hidden">
                <div className="flex items-start justify-between gap-4 p-5 pb-0 sm:p-6 sm:pb-0">
                  <div>
                    <p className="spec flex items-center gap-2 text-muted">
                      <Icon size={15} className="text-green" aria-hidden />
                      Chapter {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                      <Link href={`/category/${c.slug}/`} className="no-underline hover:text-accentdark">
                        {c.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.description}</p>
                  </div>
                  <span className="spec flex-none rounded-[5px] border-[1.5px] border-ink bg-paper2 px-2.5 py-1.5 text-center text-ink">
                    {list.length} guides
                  </span>
                </div>

                {/* Diagram strip — one thumb per guide, fills the card width */}
                <div className="flex gap-2 px-5 pt-4 sm:px-6" aria-hidden>
                  {list.map((g) => (
                    <span
                      key={g.slug}
                      className="dotgrid block min-w-0 flex-1 overflow-hidden rounded-[5px] border-[1.5px] border-ink bg-paper2"
                    >
                      <GuideVisual slug={g.slug} variant="thumb" decorative />
                    </span>
                  ))}
                </div>

                <ul className="mt-2 flex flex-1 flex-col px-5 sm:px-6">
                  {list.map((g) => (
                    <li key={g.slug} className="flex flex-1 border-b border-dashed border-line last:border-b-0">
                      <Link
                        href={`/guides/${g.slug}/`}
                        className="group flex w-full items-center gap-3.5 py-3 no-underline"
                      >
                        <span className="dotgrid hidden w-16 flex-none overflow-hidden rounded-[4px] border border-linestrong bg-paper2 min-[420px]:block">
                          <GuideVisual slug={g.slug} variant="thumb" decorative />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium text-ink group-hover:text-accentdark">
                            {g.title}
                          </span>
                          <span className="mt-0.5 block text-xs font-medium text-muted">
                            {g.time} · {g.difficulty}
                          </span>
                        </span>
                        <ArrowRight size={16} className="row-arrow flex-none" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t-[1.5px] border-dashed border-linestrong bg-paper2 px-5 py-3.5 sm:px-6">
                  <Link
                    href={`/category/${c.slug}/`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accentdark no-underline hover:underline hover:underline-offset-4"
                  >
                    Open chapter <ArrowRight size={15} aria-hidden />
                  </Link>
                  <span className="spec text-muted">Guides only in this chapter</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="wrap">
        <AdSlot unit="box2" />
      </div>

      {/* Latest repair tips */}
      <section className="wrap mt-14" aria-label="Latest repair tips blog"><div className="rounded-2xl border border-accent bg-accentsoft p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <TipBadge />
            <h2 className="mt-1 font-display text-3xl font-semibold text-ink">Repair Tips blog — latest short reads</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Short blog articles, separate from the step-by-step guides above — what to look at
              first, what to do, and when to call a pro.
            </p>
          </div>
          <Link href="/blog/" className="btn-primary">
            All {blogPosts.length} repair tips <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[blogPosts[0], blogPosts[8], blogPosts[28]].filter(Boolean).map((post) => (
            <BlogCard key={post.slug} post={post} index={blogPosts.indexOf(post)} />
          ))}
        </div>
        </div>
      </section>

      <div className="wrap">
        <AdSlot unit="leaderboard2" />
      </div>

      {/* Trust / editorial strip */}
      <section className="wrap mt-14" aria-label="How guides are checked">
        <div
          className="grid gap-6 rounded-[6px] border-[1.5px] border-ink p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center"
          style={{ background: 'var(--green-panel)', color: 'var(--on-green)', boxShadow: 'var(--hard-shadow)' }}
        >
          <div>
            <p className="spec opacity-70">Researched, not guessed</p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold sm:text-3xl">
              Sourced guides, honest author
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed opacity-90">
              These guides are compiled from manufacturer instructions and official guidance —
              collected information, written in our own words, with sources linked on every
              page. {siteConfig.author.note} We cannot help with your specific home, diagnose a
              problem, or do the repair for you: this site is general information only, limited
              to low-risk jobs and reviewed at least every 12 months.
            </p>
          </div>
          <ul className="space-y-2 text-sm opacity-90">
            <li className="flex gap-2">
              <CalendarCheck size={16} className="mt-0.5 flex-none" aria-hidden />
              Content verified against manufacturer and official sources, with the reviewed
              date on every guide
            </li>
            <li className="flex gap-2">
              <BookOpenCheck size={16} className="mt-0.5 flex-none" aria-hidden />
              At least two official or manufacturer sources per guide
            </li>
            <li className="flex gap-2">
              <ShieldAlert size={16} className="mt-0.5 flex-none" aria-hidden />
              No wiring, gas, or structural instructions — ever
            </li>
          </ul>
          <Link href="/editorial-policy/" className="btn-primary justify-self-start lg:justify-self-end">
            Editorial policy <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
