import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  ChevronRight,
  CircleX,
  Clock,
  ExternalLink,
  PhoneCall,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { PrintButton } from '@/components/ActionButtons';
import FaqAccordion from '@/components/FaqAccordion';
import GuideRow, { DifficultyMeter, formatDate } from '@/components/GuideRow';
import JsonLd from '@/components/JsonLd';
import ToolsChecklist from '@/components/ToolsChecklist';
import { categoryIcons } from '@/components/category-icons';
import { getCategory, getGuide, guides, guidesInCategory } from '@/lib/guides';
import { toIndexItem } from '@/lib/index-items';
import { siteConfig } from '@/lib/site-config';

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
    openGraph: {
      type: 'article',
      title: guide.title,
      description: guide.description,
      url: `/guides/${guide.slug}/`,
      modifiedTime: guide.updated,
    },
  };
}

const TOC = [
  ['safety', 'Safety first'],
  ['short-answer', 'The short answer'],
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

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const category = getCategory(guide.category);
  const CategoryIcon = categoryIcons[guide.category];
  const index = guides.findIndex((g) => g.slug === guide.slug);
  const prev = guides[index - 1];
  const next = guides[index + 1];
  const related = [
    ...guidesInCategory(guide.category).filter((g) => g.slug !== guide.slug),
    ...guides.filter((g) => g.category !== guide.category),
  ].slice(0, 3);
  const url = `${siteConfig.siteUrl}/guides/${guide.slug}/`;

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
          mainEntity: guide.faqs.map((f) => ({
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
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-dashed border-linestrong py-3 text-sm font-medium text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarCheck size={15} className="text-green" aria-hidden />
            Last reviewed: <time dateTime={guide.updated} className="text-ink">{formatDate(guide.updated)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={15} className="text-green" aria-hidden /> {guide.time}
          </span>
          <DifficultyMeter difficulty={guide.difficulty} />
          <span>
            By {siteConfig.author.name}, {siteConfig.author.role.toLowerCase()}
          </span>
          <PrintButton className="ml-auto min-h-10 px-4 py-2 text-sm" />
        </div>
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
            <div className="panel-soft mt-4 border-l-4 border-l-green p-5 sm:p-6">
              <p className="text-[1.05rem] leading-relaxed text-ink2">{guide.shortAnswer}</p>
            </div>
          </section>

          {/* 4. Tools and materials (+ affiliate disclosure line near tools) */}
          <section data-section="tools" id="tools" className="mt-10 scroll-mt-24">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionTitle n="02">Tools and materials</SectionTitle>
              <span className="spec inline-flex items-center gap-1.5 text-muted">
                <Wrench size={14} aria-hidden /> Tick each item as you gather it
              </span>
            </div>
            <div className="mt-4">
              <ToolsChecklist tools={guide.tools} />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Product names above are generic. This site may earn a commission from affiliate
              links in the future; no affiliate links are live yet. See our{' '}
              <Link href="/affiliate-disclosure/" className="font-semibold text-accentdark underline underline-offset-2">
                Affiliate Disclosure
              </Link>
              .
            </p>
          </section>

          {/* 5. Estimated time and difficulty */}
          <section data-section="time-difficulty" id="time-difficulty" className="mt-10 scroll-mt-24">
            <SectionTitle n="03">Time and difficulty</SectionTitle>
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
            <SectionTitle n="04">Step by step</SectionTitle>
            <ol className="relative mt-6 space-y-0">
              {guide.steps.map((step, i) => (
                <li key={step.heading} className="relative flex gap-4 pb-7 last:pb-0 sm:gap-5">
                  {i < guide.steps.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-12 bottom-0 left-[1.3125rem] border-l-2 border-dashed border-linestrong"
                    />
                  )}
                  <span
                    aria-hidden
                    className="z-10 flex h-11 w-11 flex-none items-center justify-center rounded-full border-[1.5px] border-ink bg-accent font-mono text-base font-bold tabular-nums"
                    style={{ color: 'var(--on-accent)', boxShadow: 'var(--hard-shadow-sm)' }}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 pt-1.5">
                    <h3 className="font-display text-xl font-semibold text-ink">{step.heading}</h3>
                    <p className="mt-1.5 leading-relaxed text-ink2">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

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
            <SectionTitle n="05">Common mistakes</SectionTitle>
            <ul className="panel-soft mt-4 divide-y divide-dashed divide-line overflow-hidden">
              {guide.commonMistakes.map((m) => (
                <li key={m} className="flex gap-3 px-5 py-3.5 leading-relaxed text-ink2">
                  <CircleX size={18} className="mt-1 flex-none text-danger" aria-hidden />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 9. Sources */}
          <section data-section="sources" id="sources" className="mt-10 scroll-mt-24">
            <SectionTitle n="06">Sources</SectionTitle>
            <p className="mt-3 text-sm text-muted">
              This guide was researched from these manufacturer and official sources:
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

          {/* 10. Affiliate disclosure */}
          <section
            data-section="affiliate-disclosure"
            id="affiliate-disclosure"
            className="no-print panel-soft mt-10 scroll-mt-24 p-5 sm:p-6"
          >
            <p className="spec text-muted">Affiliate disclosure</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              HomeRepairHow may earn a commission if you buy tools or materials through affiliate
              links on this site, at no extra cost to you. No affiliate links are live yet; they
              will only be added after affiliate program approval, next to products that are
              genuinely useful for the step. We never claim to have tested a product we have not
              tested. Read the full{' '}
              <Link href="/affiliate-disclosure/" className="font-semibold text-accentdark underline underline-offset-2">
                Affiliate Disclosure
              </Link>
              .
            </p>
          </section>

          {/* 11. FAQ */}
          <section data-section="faq" id="faq" className="no-print mt-10 scroll-mt-24">
            <SectionTitle n="07">Frequently asked questions</SectionTitle>
            <div className="mt-4">
              <FaqAccordion faqs={guide.faqs} idPrefix={guide.slug} />
            </div>
          </section>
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

      {/* Related guides */}
      <section className="no-print mt-12" aria-label="Related guides">
        <p className="spec text-accentdark">Keep fixing</p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-ink">Related guides</h2>
        <div className="panel mt-5 divide-y divide-dashed divide-line overflow-hidden">
          {related.map((g) => (
            <GuideRow key={g.slug} item={toIndexItem(g.slug)} />
          ))}
        </div>
      </section>
    </article>
  );
}
