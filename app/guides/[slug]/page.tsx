import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowDown,
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  BadgeCheck,
  Bath,
  BatteryCharging,
  BookOpenCheck,
  CalendarCheck,
  Camera,
  ChevronRight,
  CircleX,
  Clock,
  DoorOpen,
  Droplets,
  ExternalLink,
  Eye,
  Flashlight,
  Gauge,
  Hand,
  ListChecks,
  Paintbrush,
  PhoneCall,
  Plug,
  RotateCcw,
  Scissors,
  Screwdriver,
  Search,
  ShieldAlert,
  ShowerHead,
  Tag,
  Sparkles,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import { CopyLinkButton, PrintButton } from '@/components/ActionButtons';
import FaqAccordion from '@/components/FaqAccordion';
import GuideRow, { DifficultyMeter, formatDate } from '@/components/GuideRow';
import GuideVisual, { GUIDE_CAPTIONS } from '@/components/GuideVisual';
import JsonLd from '@/components/JsonLd';
import ToolsChecklist from '@/components/ToolsChecklist';
import { categoryIcons } from '@/components/category-icons';
import { getCategory, getGuide, guides, guidesInCategory } from '@/lib/guides';
import { getGuideDepth } from '@/lib/guide-depth';
import { toIndexItem } from '@/lib/index-items';
import { siteConfig } from '@/lib/site-config';
import { socialCards } from '@/lib/seo';
import { blogPosts } from '@/lib/blog';

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}/` },
    ...socialCards(guide.title, guide.description, `/guides/${guide.slug}/`, 'article'),
  };
}

const TOC = [
  ['safety', 'Safety first'],
  ['short-answer', 'The short answer'],
  ['diagnosis', 'Which cause is yours?'],
  ['tools', 'Tools and materials'],
  ['time-difficulty', 'Time and difficulty'],
  ['steps', 'Step by step'],
  ['call-professional', 'When to call a professional'],
  ['common-mistakes', 'Common mistakes'],
  ['sources', 'Sources'],
  ['faq', 'Questions'],
] as const;

function SectionTitle({ n, children }: { n: string; children: string }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="font-mono text-sm font-bold text-accentdark tabular-nums">{n}</span>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
        {children}
      </h2>
    </div>
  );
}

/** Small visual marker per step, chosen from what the step does. */
function stepIcon(heading: string, text: string): LucideIcon {
  const s = `${heading} ${text}`.toLowerCase();
  if (/shut off|turn off|switch off|breaker|power|unplug/.test(s)) return Zap;
  if (/water|flush|drain|leak|rinse|soak/.test(s)) return Droplets;
  if (/watch|look|check|inspect|find|test|listen/.test(s)) return Eye;
  if (/search|locate|identify/.test(s)) return Search;
  if (/screw|tighten|loosen/.test(s)) return Screwdriver;
  if (/cut|scrape|remove the old|peel/.test(s)) return Scissors;
  if (/paint|prime|compound|caulk|smooth|fill|patch|sand/.test(s)) return Paintbrush;
  if (/battery/.test(s)) return BatteryCharging;
  if (/plug|outlet|reset|gfci/.test(s)) return Plug;
  if (/door|hinge|handle|lever/.test(s)) return DoorOpen;
  if (/shower/.test(s)) return ShowerHead;
  if (/tub|bath/.test(s)) return Bath;
  if (/clean|wipe|dry/.test(s)) return Sparkles;
  if (/flashlight|light/.test(s)) return Flashlight;
  if (/again|repeat|wait|dry time|cure/.test(s)) return RotateCcw;
  if (/hand|finger|press|push|pull|lift|turn/.test(s)) return Hand;
  return Wrench;
}


/** Motion cue badge on the step tile: shows the ACTION, not just an icon. */
function actionCue(heading: string, text: string): { Icon: LucideIcon; label: string } {
  const s = `${heading} ${text}`.toLowerCase();
  if (/tighten|screw|bolt/.test(s)) return { Icon: RotateCcw, label: 'Tighten' };
  if (/turn|twist|rotate/.test(s)) return { Icon: RotateCcw, label: 'Turn' };
  if (/push|press|plunge/.test(s)) return { Icon: ArrowDownUp, label: 'Push / pull' };
  if (/lift|raise|pull up/.test(s)) return { Icon: ArrowUp, label: 'Lift' };
  if (/watch|look|check|inspect|test|listen|find/.test(s)) return { Icon: Eye, label: 'Look' };
  if (/wait|dry|cure|again|repeat/.test(s)) return { Icon: Clock, label: 'Wait' };
  if (/clean|wipe|smooth|spread|scrape/.test(s)) return { Icon: Hand, label: 'By hand' };
  return { Icon: Check, label: 'Do it' };
}

const SAFETY_GLANCE: Record<string, string> = {
  plumbing: 'Water shutoff first',
  'walls-and-drywall': 'Mask + ventilation',
  'doors-and-hardware': 'Pinch points',
  electrical: 'Power off first',
};

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const category = getCategory(guide.category);
  const CategoryIcon = categoryIcons[guide.category];
  const index = guides.findIndex((g) => g.slug === guide.slug);
  const prev = guides[index - 1];
  const next = guides[index + 1];
  const depth = getGuideDepth(guide.slug);
  const allFaqs = [...guide.faqs, ...(depth?.faqs ?? [])];
  const relatedTips = blogPosts.filter((p) => p.relatedGuide === guide.slug).slice(0, 3);
  const related = [
    ...guidesInCategory(guide.category).filter((g) => g.slug !== guide.slug),
    ...guides.filter((g) => g.category !== guide.category),
  ].slice(0, 3);
  const url = `${siteConfig.siteUrl}/guides/${guide.slug}/`;
  const wordCount = [
    guide.shortAnswer,
    ...guide.safety,
    ...guide.steps.map((s) => `${s.heading} ${s.text}`),
    ...(depth?.diagnosis.map((d) => `${d.symptom} ${d.cause} ${d.check}`) ?? []),
    ...allFaqs.map((f) => `${f.question} ${f.answer}`),
  ]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  const readingMinutes = Math.max(2, Math.round(wordCount / 200));
  const tags = [
    category?.name ?? 'Guides',
    guide.title.replace('How to ', ''),
    `${guide.difficulty} DIY`,
    'Step by step',
    'Safety first',
  ];

  return (
    <article className="wrap py-8 sm:py-10">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.title,
          description: guide.description,
          dateModified: guide.updated,
          datePublished: guide.updated,
          mainEntityOfPage: url,
          author: { '@type': 'Person', name: siteConfig.author.name },
          publisher: { '@type': 'Organization', name: siteConfig.name, url: `${siteConfig.siteUrl}/` },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: guide.title,
          description: guide.description,
          url,
          inLanguage: 'en-US',
          supply: guide.tools.map((t) => ({ '@type': 'HowToSupply', name: t })),
          step: guide.steps.map((s, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: s.heading,
            text: s.text,
            url: `${url}#steps`,
          })),
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.siteUrl}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: category?.name ?? 'Guides',
              item: `${siteConfig.siteUrl}/category/${guide.category}/`,
            },
            { '@type': 'ListItem', position: 3, name: guide.title, item: url },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: allFaqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />

      <nav aria-label="Breadcrumb" className="no-print flex flex-wrap items-center gap-1 text-sm text-muted">
        <Link href="/" className="font-medium no-underline hover:text-accentdark hover:underline hover:underline-offset-4">
          Guide index
        </Link>
        <ChevronRight size={14} aria-hidden />
        <Link
          href={`/category/${guide.category}/`}
          className="font-medium no-underline hover:text-accentdark hover:underline hover:underline-offset-4"
        >
          {category?.name}
        </Link>
        <ChevronRight size={14} aria-hidden />
        <span aria-current="page" className="font-semibold text-ink">
          {guide.title}
        </span>
      </nav>

      {/* 1. Title + last reviewed date */}
      <header data-section="title" className="mt-6">
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <span className="stamp text-green">
            <CategoryIcon size={13} aria-hidden /> {category?.name}
          </span>
          <span className="stamp text-accentdark">{guide.difficulty} job</span>
          <span className="spec text-muted">
            Guide No. {String(index + 1).padStart(2, '0')} of {guides.length}
          </span>
        </div>
        <h1 className="mt-4 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl">
          {guide.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-dashed border-linestrong py-3.5 text-sm font-medium text-muted">
          <span className="inline-flex items-center gap-2.5">
            <span
              aria-hidden
              className="flex h-10 w-10 flex-none items-center justify-center rounded-full border-[1.5px] border-ink bg-greensoft font-display text-sm font-bold text-green"
            >
              AA
            </span>
            <span className="leading-tight">
              <span className="block font-semibold text-ink">{siteConfig.author.name}</span>
              <span className="block text-xs">{siteConfig.author.role}</span>
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarCheck size={15} className="text-green" aria-hidden />
            Last reviewed: <time dateTime={guide.updated} className="text-ink">{formatDate(guide.updated)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={15} className="text-green" aria-hidden /> {readingMinutes} min read
          </span>
          <span className="stamp text-green">
            <BadgeCheck size={13} aria-hidden /> Source-verified
          </span>
          <span className="ml-auto flex flex-wrap gap-2.5">
            <PrintButton className="min-h-10 px-4 py-2 text-sm" />
          </span>
        </div>
        <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-muted">
          <BadgeCheck size={16} className="mt-0.5 flex-none text-green" aria-hidden />
          <span>
            Content verified against manufacturer and official sources · Reviewed{' '}
            {formatDate(guide.updated)} · Sources linked below. Compiled information — not
            personal testing or trade experience.
          </span>
        </p>
          </div>
          <figure className="no-print dotgrid m-0 overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-paper2 px-3 pt-3" style={{ boxShadow: 'var(--hard-shadow-sm)' }}>
            <GuideVisual slug={guide.slug} />
            <figcaption className="border-t border-dashed border-linestrong px-2 py-2.5 text-sm leading-snug font-medium text-ink2">
              <span className="spec mr-2 text-accentdark">Fig. {String(index + 1).padStart(2, '0')}</span>
              {GUIDE_CAPTIONS[guide.slug] ?? 'Know the parts before you start.'}
            </figcaption>
          </figure>
        </div>

        {/* At a glance — the whole job in four tiles */}
        <dl className="no-print mt-7 grid grid-cols-2 divide-dashed divide-linestrong overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-card sm:grid-cols-4 sm:divide-x">
          <div className="border-b border-dashed border-linestrong p-4 sm:border-b-0">
            <dt className="spec flex items-center gap-1.5 text-muted">
              <Clock size={14} className="text-accentdark" aria-hidden /> Time
            </dt>
            <dd className="m-0 mt-1.5 font-display text-base leading-snug font-semibold text-ink">{guide.time}</dd>
          </div>
          <div className="border-b border-l border-dashed border-linestrong p-4 sm:border-b-0 sm:border-l-0">
            <dt className="spec flex items-center gap-1.5 text-muted">
              <Gauge size={14} className="text-accentdark" aria-hidden /> Difficulty
            </dt>
            <dd className="m-0 mt-1.5 flex flex-wrap items-center gap-2.5 font-display text-base font-semibold text-ink">
              {guide.difficulty}
              <DifficultyMeter difficulty={guide.difficulty} showLabel={false} />
            </dd>
          </div>
          <div className="p-4">
            <dt className="spec flex items-center gap-1.5 text-muted">
              <ListChecks size={14} className="text-accentdark" aria-hidden /> Tools to gather
            </dt>
            <dd className="m-0 mt-1.5 font-display text-base font-semibold text-ink">
              {guide.tools.length} items
            </dd>
          </div>
          <div className="border-l border-dashed border-linestrong p-4 sm:border-l-0">
            <dt className="spec flex items-center gap-1.5 text-muted">
              <ShieldAlert size={14} className="text-accentdark" aria-hidden /> Safety
            </dt>
            <dd className="m-0 mt-1.5 font-display text-base leading-snug font-semibold text-ink">
              {SAFETY_GLANCE[guide.category] ?? 'Read the safety box'}
            </dd>
          </div>
        </dl>
      </header>

      {/* Mobile jump chips */}
      <nav aria-label="In this guide" className="no-print chip-scroll -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden">
        {TOC.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex-none rounded-full border border-linestrong bg-card px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-ink2 no-underline transition-colors hover:border-ink hover:bg-accentsoft hover:text-accentdark"
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="guide-layout mt-8 grid items-start gap-8 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-10">
        {/* Sticky contents rail */}
        <aside className="no-print sticky top-24 hidden lg:block">
          <div className="panel-soft overflow-hidden">
            <p className="spec border-b border-dashed border-linestrong bg-paper2 px-4 py-3 text-muted">
              In this guide
            </p>
            <ol className="divide-y divide-dashed divide-line">
              {TOC.map(([id, label], i) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-ink2 no-underline transition-colors hover:bg-accentsoft hover:text-accentdark"
                  >
                    <span className="font-mono text-xs font-bold text-accentdark tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
            <div className="border-t border-dashed border-linestrong p-4">
              <PrintButton className="w-full" />
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Prints as a one-job checklist: safety, tools, steps and sources.
              </p>
            </div>
          </div>
          <div className="panel-soft mt-4 p-4 text-xs leading-relaxed text-muted">
            <p className="spec text-muted">About the author</p>
            <p className="mt-2">
              {siteConfig.author.note} Guides are researched from the sources listed on each page.
            </p>
            <Link
              href="/editorial-policy/"
              className="mt-2 inline-flex items-center gap-1 font-semibold text-accentdark no-underline hover:underline hover:underline-offset-4"
            >
              Editorial Policy <ArrowRight size={13} aria-hidden />
            </Link>
          </div>
        </aside>

        <div className="guide-main min-w-0">
          {/* 2. Safety warning box */}
          <section
            data-section="safety"
            id="safety"
            aria-label="Safety warning"
            className="scroll-mt-24 rounded-[6px] border-2 border-accent bg-safetybg p-5 text-safetyink sm:p-6"
            style={{ boxShadow: 'var(--hard-shadow-sm)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-start gap-2.5 font-display text-xl font-semibold sm:items-center">
                <ShieldAlert size={22} className="mt-0.5 flex-none sm:mt-0" aria-hidden /> Safety first — read before you start
              </h2>
              <span className="stamp">Do not skip</span>
            </div>
            <ul className="mt-4 space-y-2.5 leading-relaxed">
              {guide.safety.map((s) => (
                <li key={s} className="flex gap-2.5">
                  <span aria-hidden className="mt-[0.55rem] h-2 w-2 flex-none rotate-45 bg-accent" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Short answer */}
          <section data-section="short-answer" id="short-answer" className="mt-10 scroll-mt-24">
            <SectionTitle n="01">The short answer</SectionTitle>
            <div className="panel-soft mt-4 flex gap-4 border-l-4 border-l-green p-5 sm:p-6">
              <span className="hidden h-11 w-11 flex-none items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-greensoft text-green sm:flex">
                <BookOpenCheck size={20} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-lg leading-relaxed font-medium text-ink">{guide.shortAnswer}</p>
                <p className="mt-3 border-t border-dashed border-linestrong pt-3 text-sm leading-relaxed text-muted">
                  Compiled from manufacturer and official sources, linked below. General
                  information only — we can’t diagnose or fix your specific home.
                </p>
              </div>
            </div>
          </section>

          {/* 3b. Diagnosis — which cause is yours? */}
          {depth && (
            <section data-section="diagnosis" id="diagnosis" className="mt-10 scroll-mt-24">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SectionTitle n="02">Which cause is yours?</SectionTitle>
                <span className="spec inline-flex items-center gap-1.5 text-muted">
                  <Search size={14} aria-hidden /> Match the symptom, run the quick check
                </span>
              </div>
              <div className="panel mt-4 overflow-hidden">
                <div className="hidden grid-cols-[1.1fr_1fr_1.2fr_auto] gap-4 border-b-[1.5px] border-ink bg-paper2 px-5 py-3 md:grid">
                  <span className="spec text-muted">Symptom</span>
                  <span className="spec text-muted">Likely cause</span>
                  <span className="spec text-muted">Quick check</span>
                  <span className="spec text-muted">Fix</span>
                </div>
                <ul className="divide-y divide-dashed divide-line">
                  {depth.diagnosis.map((row) => (
                    <li
                      key={row.symptom}
                      className="grid gap-2 px-5 py-4 md:grid-cols-[1.1fr_1fr_1.2fr_auto] md:items-center md:gap-4"
                    >
                      <span className="min-w-0 font-semibold break-words text-ink">{row.symptom}</span>
                      <span className="min-w-0 break-words text-ink2">
                        <span className="spec mr-2 text-muted md:hidden">Cause</span>
                        {row.cause}
                      </span>
                      <span className="min-w-0 break-words text-ink2">
                        <span className="spec mr-2 text-muted md:hidden">Check</span>
                        {row.check}
                      </span>
                      <a
                        href={`#step-${row.step}`}
                        className="inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-accent px-3 py-1 font-mono text-xs font-bold whitespace-nowrap no-underline transition-transform hover:-translate-y-0.5"
                        style={{ color: 'var(--on-accent)' }}
                      >
                        Step {row.step} <ArrowDown size={13} strokeWidth={3} aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Decision point flowchart */}
              <div className="panel-soft dotgrid mt-4 p-5 sm:p-6">
                <p className="spec text-accentdark">Decision point</p>
                <div className="mx-auto mt-3 w-fit max-w-full rounded-[6px] border-2 border-ink bg-card px-5 py-3 text-center font-display text-lg leading-snug font-semibold text-ink" style={{ boxShadow: 'var(--hard-shadow-sm)' }}>
                  {depth.decision.question}
                </div>
                <div className={`mt-2 grid gap-4 ${depth.decision.branches.length > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                  {depth.decision.branches.map((branch) => (
                    <div key={branch.condition} className="flex flex-col items-center">
                      <span aria-hidden className="flex flex-col items-center text-accentdark">
                        <span className="h-5 border-l-2 border-dashed border-linestrong" />
                        <ArrowDown size={16} strokeWidth={3} className="-mt-1" />
                      </span>
                      <div
                        className={`w-full flex-1 rounded-[6px] border-2 p-4 ${
                          branch.kind === 'pro'
                            ? 'border-danger bg-dangersoft'
                            : 'border-green bg-greensoft'
                        }`}
                      >
                        <p className={`spec flex items-center gap-1.5 ${branch.kind === 'pro' ? 'text-danger' : 'text-green'}`}>
                          {branch.kind === 'pro' ? (
                            <><PhoneCall size={14} aria-hidden /> Call a pro</>
                          ) : (
                            <><Check size={14} strokeWidth={3} aria-hidden /> Do it yourself</>
                          )}
                        </p>
                        <p className="mt-2 font-semibold text-ink">{branch.condition}</p>
                        <p className="mt-1 text-sm leading-relaxed text-ink2">{branch.action}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Before you start — identify your exact part */}
              <div className="panel-soft mt-4 flex gap-4 border-l-4 border-l-accent p-5 sm:p-6">
                <span className="hidden h-11 w-11 flex-none items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-accentsoft text-accentdark sm:flex">
                  <Camera size={20} aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold text-ink">
                    Before you start: {depth.beforeYouStart.title}
                  </h3>
                  <ul className="mt-2.5 space-y-2 leading-relaxed text-ink2">
                    {depth.beforeYouStart.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <Check size={17} strokeWidth={3} className="mt-1 flex-none text-green" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* 4. Tools and materials */}
          <AdSlot unit="box2" />

          <section data-section="tools" id="tools" className="mt-10 scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionTitle n="03">Tools and materials</SectionTitle>
              <span className="spec inline-flex items-center gap-1.5 text-muted">
                <Wrench size={14} aria-hidden /> Tick each item as you gather it
              </span>
            </div>
            <div className="mt-4">
              <ToolsChecklist tools={guide.tools} />
            </div>
          </section>

          <AdSlot unit="leaderboard" />

          {/* 5. Estimated time and difficulty */}
          <section data-section="time-difficulty" id="time-difficulty" className="mt-10 scroll-mt-24">
            <SectionTitle n="04">Time and difficulty</SectionTitle>
            <div className="panel-soft mt-4 grid divide-y divide-dashed divide-linestrong sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="p-5">
                <p className="spec flex items-center gap-1.5 text-muted">
                  <Clock size={14} aria-hidden /> Estimated time
                </p>
                <p className="mt-2 font-display text-xl font-semibold text-ink">{guide.time}</p>
              </div>
              <div className="p-5">
                <p className="spec text-muted">Difficulty</p>
                <p className="mt-2 flex items-center gap-3 font-display text-xl font-semibold text-ink">
                  {guide.difficulty}
                  <DifficultyMeter difficulty={guide.difficulty} showLabel={false} />
                </p>
              </div>
            </div>
          </section>

          {/* 6. Numbered steps */}
          <section data-section="steps" id="steps" className="mt-10 scroll-mt-24">
            <SectionTitle n="05">Step by step</SectionTitle>
            <ol className="relative mt-6 space-y-4">
              {guide.steps.map((step, i) => {
                const StepIcon = stepIcon(step.heading, step.text);
                return (
                  <li key={step.heading} id={`step-${i + 1}`} className="relative flex scroll-mt-24 gap-3.5 sm:gap-4">
                    {i < guide.steps.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute top-14 -bottom-4 left-[1.3125rem] border-l-2 border-dashed border-linestrong"
                      />
                    )}
                    <span
                      aria-hidden
                      className="z-10 flex h-11 w-11 flex-none items-center justify-center rounded-full border-[1.5px] border-ink bg-accent font-mono text-base font-bold tabular-nums"
                      style={{ color: 'var(--on-accent)', boxShadow: 'var(--hard-shadow-sm)' }}
                    >
                      {i + 1}
                    </span>
                    <div className="panel-soft min-w-0 flex-1 p-4 sm:p-5">
                      <div className="flex items-start gap-3.5">
                        <span className="flex flex-none flex-col items-center gap-1">
                          <span
                            aria-hidden
                            className="relative flex h-11 w-11 items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-accentsoft text-accentdark"
                          >
                            <StepIcon size={20} />
                            <span className="absolute -right-2 -bottom-2 flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-ink bg-accent" style={{ color: 'var(--on-accent)' }}>
                              {(() => { const Cue = actionCue(step.heading, step.text).Icon; return <Cue size={11} strokeWidth={3} />; })()}
                            </span>
                          </span>
                          <span className="spec text-[0.58rem] text-accentdark">{actionCue(step.heading, step.text).label}</span>
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-xl leading-snug font-semibold text-ink">
                            {step.heading}
                          </h3>
                          <p className="mt-1.5 leading-relaxed text-ink2">{step.text}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <AdSlot unit="native" />

          {/* 7. When to call a professional */}
          <section
            data-section="call-professional"
            id="call-professional"
            className="mt-10 scroll-mt-24 rounded-[6px] border-2 border-danger bg-dangersoft p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-start gap-2.5 font-display text-xl font-semibold text-danger sm:items-center">
                <PhoneCall size={21} className="mt-0.5 flex-none sm:mt-0" aria-hidden /> When to call a professional
              </h2>
              <span className="stamp text-danger">Stop conditions</span>
            </div>
            <p className="mt-3 font-medium text-ink">Stop and hire a licensed professional if any of these apply:</p>
            <ul className="mt-3 space-y-2.5 leading-relaxed text-ink2">
              {guide.callProfessional.map((s) => (
                <li key={s} className="flex gap-2.5">
                  <span aria-hidden className="mt-[0.55rem] h-2 w-2 flex-none rotate-45 bg-danger" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-dashed border-danger/50 pt-3 font-semibold text-ink">
              Never work on live circuits, gas lines, or load-bearing walls yourself.
            </p>
          </section>

          {/* 8. Common mistakes */}
          <section data-section="common-mistakes" id="common-mistakes" className="mt-10 scroll-mt-24">
            <SectionTitle n="06">Common mistakes</SectionTitle>
            <ul className="panel-soft mt-4 divide-y divide-dashed divide-line overflow-hidden">
              {guide.commonMistakes.map((m) => (
                <li key={m} className="flex gap-3 px-5 py-3.5 leading-relaxed text-ink2">
                  <CircleX size={18} className="mt-1 flex-none text-danger" aria-hidden />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </section>

          <AdSlot unit="box" />

          {/* 9. Sources */}
          <section data-section="sources" id="sources" className="mt-10 scroll-mt-24">
            <SectionTitle n="07">Sources</SectionTitle>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              This guide is compiled from these manufacturer and official sources, written in
              our own words — it is collected information, not first-hand trade experience, and
              it cannot replace a licensed professional who can see your home:
            </p>
            <ul className="panel-soft mt-3 divide-y divide-dashed divide-line overflow-hidden">
              {guide.sources.map((s, i) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 px-5 py-3.5 no-underline transition-colors hover:bg-accentsoft"
                  >
                    <span className="font-mono text-xs font-bold text-accentdark tabular-nums">
                      S{String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-semibold break-words text-ink group-hover:text-accentdark">
                      {s.label}
                    </span>
                    <ExternalLink size={15} className="flex-none text-muted" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* 10. FAQ */}
          <AdSlot unit="leaderboard2" />

          <section data-section="faq" id="faq" className="no-print mt-10 scroll-mt-24">
            <SectionTitle n="08">Frequently asked questions</SectionTitle>
            <div className="mt-4">
              <FaqAccordion faqs={allFaqs} idPrefix={guide.slug} />
            </div>
          </section>

          {/* Blog footer: tags, share, author box */}
          <div className="no-print mt-10 border-t border-dashed border-linestrong pt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="spec inline-flex items-center gap-1.5 text-muted">
                <Tag size={13} aria-hidden /> Filed under
              </span>
              {tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/category/${guide.category}/`}
                  className="rounded-full border border-linestrong bg-card px-3 py-1 text-sm font-semibold text-ink2 no-underline transition-colors hover:border-ink hover:bg-accentsoft hover:text-accentdark"
                >
                  {tag}
                </Link>
              ))}
              <span className="ml-auto">
                <CopyLinkButton />
              </span>
            </div>

            <aside className="panel-soft mt-6 flex gap-4 p-5 sm:p-6" aria-label="About the author">
              <span
                aria-hidden
                className="flex h-14 w-14 flex-none items-center justify-center rounded-full border-[1.5px] border-ink bg-greensoft font-display text-lg font-bold text-green"
              >
                AA
              </span>
              <div className="min-w-0">
                <p className="spec text-muted">Written and compiled by</p>
                <p className="mt-1 font-display text-xl font-semibold text-ink">
                  {siteConfig.author.name}
                  <span className="ml-2 align-middle text-sm font-medium text-muted">
                    {siteConfig.author.role}
                  </span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink2">
                  {siteConfig.author.note} This guide is compiled from manufacturer and
                  official sources, linked above, and verified against them — it is general
                  information, not personal advice, and nobody here can diagnose or fix your
                  specific home.
                </p>
                <Link
                  href="/about/"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accentdark no-underline hover:underline hover:underline-offset-4"
                >
                  About HomeRepairHow <ArrowRight size={15} aria-hidden />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Prev / next in the index */}
      <nav aria-label="More guides" className="no-print mt-14 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link href={`/guides/${prev.slug}/`} className="panel-soft group p-5 no-underline transition-colors hover:bg-accentsoft">
            <span className="spec inline-flex items-center gap-1.5 text-muted">
              <ArrowLeft size={14} aria-hidden /> Previous guide
            </span>
            <span className="mt-2 block font-display text-xl font-semibold text-ink group-hover:text-accentdark">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span className="panel-soft hidden p-5 sm:block" aria-hidden>
            <span className="spec text-muted">Start of the index</span>
            <span className="mt-2 block font-display text-xl font-semibold text-muted">
              This is guide No. 01
            </span>
          </span>
        )}
        {next ? (
          <Link href={`/guides/${next.slug}/`} className="panel-soft group p-5 text-right no-underline transition-colors hover:bg-accentsoft">
            <span className="spec inline-flex items-center gap-1.5 text-muted">
              Next guide <ArrowRight size={14} aria-hidden />
            </span>
            <span className="mt-2 block font-display text-xl font-semibold text-ink group-hover:text-accentdark">
              {next.title}
            </span>
          </Link>
        ) : (
          <span className="panel-soft hidden p-5 text-right sm:block" aria-hidden>
            <span className="spec text-muted">End of the index</span>
            <span className="mt-2 block font-display text-xl font-semibold text-muted">
              This is the last guide
            </span>
          </span>
        )}
      </nav>

      {/* Related repair tips (internal links to the blog) */}
      {relatedTips.length > 0 && (
        <section className="no-print mt-12" aria-label="Related repair tips">
          <p className="spec text-accentdark">Short reads</p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-ink">
            Related repair tips
          </h2>
          <ul className="panel mt-5 divide-y divide-dashed divide-line overflow-hidden">
            {relatedTips.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}/`}
                  className="group flex items-center justify-between gap-4 px-5 py-4 no-underline transition-colors hover:bg-accentsoft"
                >
                  <span>
                    <span className="spec block text-muted">{p.category} tip</span>
                    <span className="mt-0.5 block font-display text-lg font-semibold text-ink group-hover:text-accentdark">
                      {p.title}
                    </span>
                  </span>
                  <ArrowRight size={18} aria-hidden className="flex-none text-accentdark" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Related guides */}
      <section className="no-print mt-12" aria-label="Related guides">
        <p className="spec text-accentdark">Keep fixing</p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-ink">More from the handbook</h2>
        <div className="panel mt-5 divide-y divide-dashed divide-line overflow-hidden">
          {related.map((g) => (
            <GuideRow key={g.slug} item={toIndexItem(g.slug)} />
          ))}
        </div>
      </section>
    </article>
  );
}
