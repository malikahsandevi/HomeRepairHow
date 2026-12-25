import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';
import type { Metadata } from 'next';
import {
  ArrowDownUp, ArrowLeft, ArrowRight, ArrowUp, BadgeCheck, BookOpenCheck,
  CalendarCheck, Check, ChevronRight, CircleX, Clock, ExternalLink, Eye,
  Hand, PhoneCall, RotateCcw, Tag, Wrench, type LucideIcon,
} from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import { CopyLinkButton } from '@/components/ActionButtons';
import { BlogCard } from '@/components/BlogFinder';
import GuideRow from '@/components/GuideRow';
import { formatDate } from '@/components/GuideRow';
import JsonLd from '@/components/JsonLd';
import TipVisual, { TIP_CAPTIONS } from '@/components/TipVisual';
import { GUIDE_CAPTIONS } from '@/components/GuideVisual';
import { BLOG_DATE, blogPosts, getPost, readingMinutes, relatedPosts, type TipAction } from '@/lib/blog';
import { getGuide } from '@/lib/guides';
import { toIndexItem } from '@/lib/index-items';
import { siteConfig } from '@/lib/site-config';
import { socialCards } from '@/lib/seo';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}/` },
    ...socialCards(post.title, post.description, `/blog/${post.slug}/`, 'article'),
  };
}

const ACTION_CUE: Record<TipAction, { Icon: LucideIcon; label: string }> = {
  look: { Icon: Eye, label: 'Look' },
  turn: { Icon: RotateCcw, label: 'Turn' },
  push: { Icon: ArrowDownUp, label: 'Push / pull' },
  pull: { Icon: ArrowDownUp, label: 'Push / pull' },
  lift: { Icon: ArrowUp, label: 'Lift' },
  tighten: { Icon: RotateCcw, label: 'Tighten' },
  loosen: { Icon: RotateCcw, label: 'Loosen' },
  wipe: { Icon: Hand, label: 'By hand' },
  check: { Icon: Check, label: 'Check' },
  wait: { Icon: Clock, label: 'Wait' },
  call: { Icon: PhoneCall, label: 'Call a pro' },
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const index = blogPosts.indexOf(post);
  const prev = blogPosts[index - 1];
  const next = blogPosts[index + 1];
  const related = relatedPosts(post);
  const guide = getGuide(post.relatedGuide);
  const url = `${siteConfig.siteUrl}/blog/${post.slug}/`;
  const caption = TIP_CAPTIONS[post.visual] ?? GUIDE_CAPTIONS[post.visual] ?? 'Know the parts before you start.';

  return (
    <article className="wrap py-10 sm:py-12">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          url,
          datePublished: BLOG_DATE,
          dateModified: BLOG_DATE,
          author: { '@type': 'Person', name: siteConfig.author.name },
          publisher: { '@type': 'Organization', name: siteConfig.name },
          mainEntityOfPage: url,
          keywords: post.tags.join(', '),
          articleSection: post.category,
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Repair Tips', item: `${siteConfig.siteUrl}/blog/` },
            { '@type': 'ListItem', position: 2, name: post.category, item: `${siteConfig.siteUrl}/blog/` },
            { '@type': 'ListItem', position: 3, name: post.title, item: url },
          ],
        }}
      />

      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted">
        <Link href="/blog/" className="font-medium no-underline hover:text-accentdark hover:underline hover:underline-offset-4">
          Repair Tips
        </Link>
        <ChevronRight size={14} aria-hidden />
        <span className="font-medium">{post.category}</span>
        <ChevronRight size={14} aria-hidden />
        <span aria-current="page" className="font-semibold text-ink">{post.title}</span>
      </nav>

      <header className="mt-6">
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className="stamp text-green">{post.category}</span>
              <span className="spec text-muted">
                Tip No. {String(index + 1).padStart(2, '0')} of {blogPosts.length}
              </span>
            </div>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl">
              {post.title}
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
                Reviewed: <time dateTime={BLOG_DATE} className="text-ink">{formatDate(BLOG_DATE)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} className="text-green" aria-hidden /> {readingMinutes(post)} min read
              </span>
              <span className="stamp text-green">
                <BadgeCheck size={13} aria-hidden /> Source-verified
              </span>
            </div>
            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-muted">
              <BadgeCheck size={16} className="mt-0.5 flex-none text-green" aria-hidden />
              <span>
                Content verified against manufacturer and official sources · Reviewed{' '}
                {formatDate(BLOG_DATE)} · Sources linked below. Compiled information — not
                personal testing or trade experience, and we can’t advise on or fix your
                specific home.
              </span>
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink2">{post.intro}</p>
          </div>
          <figure
            className="dotgrid m-0 overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-paper2 px-3 pt-3"
            style={{ boxShadow: 'var(--hard-shadow-sm)' }}
          >
            <TipVisual visual={post.visual} title={post.title} />
            <figcaption className="border-t border-dashed border-linestrong px-2 py-2.5 text-sm leading-snug font-medium text-ink2">
              <span className="spec mr-2 text-accentdark">Look first</span>
              {caption}
            </figcaption>
          </figure>
        </div>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-10">
        <aside className="sticky top-24 hidden lg:block">
          <div className="panel-soft overflow-hidden">
            <p className="spec border-b border-dashed border-linestrong bg-paper2 px-4 py-3 text-muted">
              In this tip
            </p>
            <ol className="divide-y divide-dashed divide-line">
              {[
                ['quick-answer', 'The quick answer'],
                ['tips', 'The tips'],
                ['checklist', post.checklistTitle],
                ['call-pro', 'When to call a pro'],
                ['sources', 'Sources'],
              ].map(([id, label], i) => (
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
            {guide && (
              <div className="border-t border-dashed border-linestrong p-4">
                <p className="spec text-muted">Full guide</p>
                <Link
                  href={`/guides/${guide.slug}/`}
                  className="mt-1.5 block font-display text-base leading-snug font-semibold text-ink no-underline hover:text-accentdark"
                >
                  {guide.title}
                </Link>
              </div>
            )}
          </div>
        </aside>

        <div className="min-w-0">
          <section id="quick-answer" className="scroll-mt-24">
            <div className="panel flex gap-4 p-5 sm:p-6">
              <span
                aria-hidden
                className="flex h-11 w-11 flex-none items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-accentsoft text-accentdark"
              >
                <BookOpenCheck size={20} />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-2xl font-semibold text-ink">The quick answer</h2>
                <p className="mt-1.5 text-[1.05rem] leading-relaxed text-ink2">{post.quickAnswer}</p>
              </div>
            </div>
            {guide && (
              <p className="mt-4 border-l-4 border-l-green bg-greensoft px-4 py-3 text-sm leading-relaxed text-ink2">
                This short tip explains the symptom. For the full step-by-step fix, read{' '}
                <Link
                  href={`/guides/${guide.slug}/`}
                  className="font-semibold text-accentdark underline underline-offset-2"
                >
                  {guide.title.toLowerCase()}
                </Link>{' '}
                in the handbook.
              </p>
            )}
          </section>

          <AdSlot unit="leaderboard" />

          <section id="tips" className="mt-10 scroll-mt-24">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm font-bold text-accentdark tabular-nums">01</span>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
                The tips
              </h2>
            </div>
            <ol className="relative mt-6 space-y-4">
              {post.tips.map((tip, i) => {
                const cue = ACTION_CUE[tip.action];
                return (
                  <Fragment key={tip.heading}>
                  <li className="relative flex gap-3.5 sm:gap-4">
                    {i < post.tips.length - 1 && (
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
                            <Wrench size={20} />
                            <span
                              className="absolute -right-2 -bottom-2 flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-ink bg-accent"
                              style={{ color: 'var(--on-accent)' }}
                            >
                              <cue.Icon size={11} strokeWidth={3} />
                            </span>
                          </span>
                          <span className="spec text-[0.58rem] text-accentdark">{cue.label}</span>
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-xl leading-snug font-semibold text-ink">
                            {tip.heading}
                          </h3>
                          <p className="mt-1.5 leading-relaxed text-ink2">{tip.text}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                  {i === 2 && (
                    <li aria-hidden className="list-none">
                      <AdSlot unit="box2" />
                    </li>
                  )}
                  </Fragment>
                );
              })}
            </ol>
          </section>

          <AdSlot unit="native" />

          <section id="checklist" className="mt-10 scroll-mt-24">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm font-bold text-accentdark tabular-nums">02</span>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
                {post.checklistTitle}
              </h2>
            </div>
            <ul className="panel-soft mt-4 divide-y divide-dashed divide-line overflow-hidden">
              {post.checklist.map((item) => (
                <li key={item.label} className="flex items-start gap-3 px-5 py-3.5 leading-relaxed text-ink2">
                  {item.good ? (
                    <Check size={19} strokeWidth={3} className="mt-0.5 flex-none text-green" aria-hidden />
                  ) : (
                    <CircleX size={19} className="mt-0.5 flex-none text-danger" aria-hidden />
                  )}
                  <span>
                    <span className="spec mr-2 text-[0.62rem] text-muted">{item.good ? 'Do' : "Don't"}</span>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="call-pro"
            className="mt-10 scroll-mt-24 rounded-[6px] border-2 border-danger bg-dangersoft p-5 sm:p-6"
          >
            <h2 className="flex items-center gap-2.5 font-display text-xl font-semibold text-danger">
              <PhoneCall size={21} aria-hidden /> When to call a professional
            </h2>
            <p className="mt-2.5 leading-relaxed text-ink2">{post.callPro}</p>
            <p className="mt-3 border-t border-dashed border-danger/50 pt-3 font-semibold text-ink">
              Never work on live circuits, gas lines, or load-bearing walls yourself.
            </p>
          </section>

          <AdSlot unit="box" />

          <section id="sources" className="mt-10 scroll-mt-24">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm font-bold text-accentdark tabular-nums">03</span>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]">
                Sources
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              This tip is compiled from these manufacturer and official sources, written in our
              own words — collected information, not first-hand trade experience.
            </p>
            <ul className="panel-soft mt-3 divide-y divide-dashed divide-line overflow-hidden">
              {post.sources.map((s, i) => (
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

          <div className="mt-10 border-t border-dashed border-linestrong pt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="spec inline-flex items-center gap-1.5 text-muted">
                <Tag size={13} aria-hidden /> Filed under
              </span>
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href="/blog/"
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
                  {siteConfig.author.note} This tip is compiled from manufacturer and official
                  sources, linked above, and verified against them — general information, not
                  personal advice, and nobody here can diagnose or fix your specific home.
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

      <AdSlot unit="leaderboard2" />

      {guide && (
        <section className="mt-12" aria-label="Related full guide">
          <p className="spec text-accentdark">Go deeper</p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-ink">The full step-by-step guide</h2>
          <div className="panel mt-5 overflow-hidden">
            <GuideRow item={toIndexItem(guide.slug)} />
          </div>
        </section>
      )}

      <nav aria-label="More tips" className="mt-10 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link href={`/blog/${prev.slug}/`} className="panel-soft group p-5 no-underline transition-colors hover:bg-accentsoft">
            <span className="spec inline-flex items-center gap-1.5 text-muted">
              <ArrowLeft size={14} aria-hidden /> Previous tip
            </span>
            <span className="mt-2 block font-display text-xl font-semibold text-ink group-hover:text-accentdark">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span className="panel-soft hidden p-5 sm:block" aria-hidden>
            <span className="spec text-muted">Start of the tips</span>
            <span className="mt-2 block font-display text-xl font-semibold text-muted">This is tip No. 01</span>
          </span>
        )}
        {next ? (
          <Link href={`/blog/${next.slug}/`} className="panel-soft group p-5 text-right no-underline transition-colors hover:bg-accentsoft">
            <span className="spec inline-flex items-center gap-1.5 text-muted">
              Next tip <ArrowRight size={14} aria-hidden />
            </span>
            <span className="mt-2 block font-display text-xl font-semibold text-ink group-hover:text-accentdark">
              {next.title}
            </span>
          </Link>
        ) : (
          <span className="panel-soft hidden p-5 text-right sm:block" aria-hidden>
            <span className="spec text-muted">End of the tips</span>
            <span className="mt-2 block font-display text-xl font-semibold text-muted">This is the last tip</span>
          </span>
        )}
      </nav>

      <section className="mt-12" aria-label="Related tips">
        <p className="spec text-accentdark">Keep fixing</p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-ink">More repair tips</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <BlogCard key={p.slug} post={p} index={blogPosts.indexOf(p)} />
          ))}
        </div>
      </section>
    </article>
  );
}
