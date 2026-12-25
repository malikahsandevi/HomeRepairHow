import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Gauge,
  PhoneCall,
  Wrench,
  XCircle,
} from 'lucide-react';
import GuideCard from '@/components/GuideCard';
import JsonLd from '@/components/JsonLd';
import { getCategory, getGuide, guides, guidesInCategory } from '@/lib/guides';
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

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const category = getCategory(guide.category);
  const related = guidesInCategory(guide.category).filter((g) => g.slug !== guide.slug);
  const url = `${siteConfig.siteUrl}/guides/${guide.slug}/`;

  return (
    <article className="wrap py-10">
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

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted">
        <Link href="/" className="no-underline hover:text-brand-dark hover:underline">Home</Link>
        <ChevronRight size={14} aria-hidden />
        <Link href={`/category/${guide.category}/`} className="no-underline hover:text-brand-dark hover:underline">
          {category?.name}
        </Link>
        <ChevronRight size={14} aria-hidden />
        <span aria-current="page" className="font-medium text-ink">{guide.title}</span>
      </nav>

      {/* 1. Title + last reviewed date */}
      <header data-section="title" className="mt-6 max-w-3xl">
        <p className="text-xs font-semibold tracking-wide text-brand uppercase">{category?.name}</p>
        <h1 className="mt-2 text-3xl leading-tight font-extrabold tracking-tight text-ink md:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarCheck size={15} aria-hidden />
            Last reviewed: <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
          </span>
          <span>By {siteConfig.author.name}, {siteConfig.author.role.toLowerCase()}</span>
        </p>
      </header>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 max-w-3xl">
          {/* 2. Safety warning box */}
          <section
            data-section="safety"
            aria-label="Safety warning"
            className="rounded-2xl border border-amber-300 bg-amber-50 p-5"
          >
            <h2 className="flex items-center gap-2 text-base font-bold text-amber-900">
              <AlertTriangle size={19} aria-hidden /> Safety first — read before you start
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-amber-950">
              {guide.safety.map((s) => (
                <li key={s} className="flex gap-2">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 3. Short answer */}
          <section data-section="short-answer" className="mt-8">
            <h2 className="text-xl font-extrabold tracking-tight text-ink">The short answer</h2>
            <p className="mt-3 leading-relaxed text-ink-2">{guide.shortAnswer}</p>
          </section>

          {/* 4. Tools and materials (+ affiliate disclosure line near tools) */}
          <section data-section="tools" className="mt-8">
            <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-ink">
              <Wrench size={20} className="text-brand" aria-hidden /> Tools and materials
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {guide.tools.map((t) => (
                <li key={t} className="flex gap-2 rounded-xl border border-line bg-card px-3.5 py-2.5 text-sm text-ink-2">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Product names above are generic. This site may earn a commission from affiliate
              links in the future; no affiliate links are live yet. See our{' '}
              <Link href="/affiliate-disclosure/" className="font-medium text-brand-dark underline">
                Affiliate Disclosure
              </Link>
              .
            </p>
          </section>

          {/* 5. Estimated time and difficulty */}
          <section data-section="time-difficulty" className="mt-8">
            <h2 className="text-xl font-extrabold tracking-tight text-ink">Time and difficulty</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              <p className="inline-flex items-center gap-2 rounded-xl bg-brand-soft px-4 py-2.5 text-sm font-semibold text-brand-dark">
                <Clock size={16} aria-hidden /> Estimated time: {guide.time}
              </p>
              <p className="inline-flex items-center gap-2 rounded-xl bg-brand-soft px-4 py-2.5 text-sm font-semibold text-brand-dark">
                <Gauge size={16} aria-hidden /> Difficulty: {guide.difficulty}
              </p>
            </div>
          </section>

          {/* 6. Numbered steps */}
          <section data-section="steps" className="mt-10">
            <h2 className="text-xl font-extrabold tracking-tight text-ink">Step by step</h2>
            <ol className="mt-5 space-y-6">
              {guide.steps.map((step, i) => (
                <li key={step.heading} className="flex gap-4">
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-ink">{step.heading}</h3>
                    <p className="mt-1.5 leading-relaxed text-ink-2">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 7. When to call a professional */}
          <section
            data-section="call-professional"
            className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-5"
          >
            <h2 className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-red-900">
              <PhoneCall size={19} aria-hidden /> When to call a professional
            </h2>
            <p className="mt-2 text-sm text-red-950">
              Stop and hire a licensed professional if any of these apply:
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-red-950">
              {guide.callProfessional.map((s) => (
                <li key={s} className="flex gap-2">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-red-950">
              Never work on live circuits, gas lines, or load-bearing walls yourself.
            </p>
          </section>

          {/* 8. Common mistakes */}
          <section data-section="common-mistakes" className="mt-10">
            <h2 className="text-xl font-extrabold tracking-tight text-ink">Common mistakes</h2>
            <ul className="mt-3 space-y-2.5">
              {guide.commonMistakes.map((m) => (
                <li key={m} className="flex gap-2.5 leading-relaxed text-ink-2">
                  <XCircle size={17} className="mt-1 shrink-0 text-red-500" aria-hidden />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 9. Sources */}
          <section data-section="sources" className="mt-10">
            <h2 className="text-xl font-extrabold tracking-tight text-ink">Sources</h2>
            <p className="mt-2 text-sm text-muted">
              This guide was researched from these manufacturer and official sources:
            </p>
            <ul className="mt-3 space-y-2">
              {guide.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium break-words text-brand-dark underline decoration-brand/40 underline-offset-2 hover:decoration-brand"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* 10. Affiliate disclosure */}
          <section data-section="affiliate-disclosure" className="mt-10 rounded-2xl border border-line bg-card p-5">
            <h2 className="text-base font-bold text-ink">Affiliate disclosure</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              HomeRepairHow may earn a commission if you buy tools or materials through affiliate
              links on this site, at no extra cost to you. No affiliate links are live yet; they
              will only be added after affiliate program approval, next to products that are
              genuinely useful for the step. We never claim to have tested a product we have not
              tested. Read the full{' '}
              <Link href="/affiliate-disclosure/" className="font-medium text-brand-dark underline">
                Affiliate Disclosure
              </Link>
              .
            </p>
          </section>

          {/* 11. FAQ */}
          <section data-section="faq" className="mt-10">
            <h2 className="text-xl font-extrabold tracking-tight text-ink">Frequently asked questions</h2>
            <div className="mt-4 space-y-3">
              {guide.faqs.map((f) => (
                <details key={f.question} className="group rounded-2xl border border-line bg-card px-5 py-4">
                  <summary className="cursor-pointer list-none font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.question}
                  </summary>
                  <p className="mt-2 leading-relaxed text-ink-2">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="rounded-2xl border border-line bg-card p-5 lg:sticky lg:top-24">
          <h2 className="text-sm font-semibold tracking-wide text-muted uppercase">More in {category?.name}</h2>
          <ul className="mt-3 space-y-3">
            {related.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}/`}
                  className="group flex items-start justify-between gap-2 text-sm font-semibold text-ink no-underline hover:text-brand-dark"
                >
                  <span>{g.title}</span>
                  <ArrowRight size={15} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
            <p>
              <strong className="text-ink">About the author:</strong> {siteConfig.author.note}{' '}
              Guides are researched from the sources listed on each page. See our{' '}
              <Link href="/editorial-policy/" className="font-medium text-brand-dark underline">
                Editorial Policy
              </Link>
              .
            </p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink">Related guides</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
