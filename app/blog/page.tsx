import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, BookOpenCheck } from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import BlogFinder from '@/components/BlogFinder';
import JsonLd from '@/components/JsonLd';
import TipVisual from '@/components/TipVisual';
import { blogPosts } from '@/lib/blog';
import { siteConfig } from '@/lib/site-config';
import { socialCards } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Repair Tips Blog',
  description:
    'Short, visual home repair tips for US homeowners and renters: plumbing, paint, doors, electrical safety, and home care — compiled from manufacturer and official sources.',
  alternates: { canonical: '/blog/' },
  ...socialCards(
    'Repair Tips Blog',
    'Short, visual home repair tips for US homeowners and renters: plumbing, paint, doors, electrical safety, and home care — compiled from manufacturer and official sources.',
    '/blog/',
  ),
};

export default function BlogIndexPage() {
  return (
    <div className="wrap py-10 sm:py-12">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'HomeRepairHow Repair Tips',
          url: `${siteConfig.siteUrl}/blog/`,
          description:
            'Short, visual home repair tips compiled from manufacturer and official sources.',
          publisher: { '@type': 'Organization', name: siteConfig.name },
        }}
      />

      <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="min-w-0">
          <p className="spec text-accentdark">The handbook, in short reads</p>
          <h1 className="mt-2 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-ink sm:text-5xl">
            Repair Tips
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink2">
            {blogPosts.length} short, visual tips for the small stuff around the house — what to
            look at first, what to do, and when to stop and call a licensed professional. Compiled
            from manufacturer and official sources; general information only, not personal advice.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="stamp text-green">
              <BadgeCheck size={13} aria-hidden /> Source-verified
            </span>
            <Link href="/#guide-index" className="btn-ghost">
              <BookOpenCheck size={16} aria-hidden /> Full step-by-step guides
            </Link>
            <Link
              href="/editorial-policy/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accentdark no-underline hover:underline hover:underline-offset-4"
            >
              How content is verified <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
        <figure
          className="dotgrid m-0 overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-paper2 px-3 pt-3"
          style={{ boxShadow: 'var(--hard-shadow-sm)' }}
        >
          <TipVisual visual="toolkit" />
          <figcaption className="border-t border-dashed border-linestrong px-2 py-2.5 text-sm leading-snug font-medium text-ink2">
            <span className="spec mr-2 text-accentdark">Start here</span>
            Ten basic tools handle most small jobs in these tips.
          </figcaption>
        </figure>
      </div>

      <AdSlot unit="leaderboard" />

      <div className="mt-9">
        <BlogFinder />
      </div>

      <AdSlot unit="native" />

      <section
        className="mt-12 rounded-[6px] border-[1.5px] border-ink p-6 sm:p-8"
        style={{ background: 'var(--green-panel)', color: 'var(--on-green)', boxShadow: 'var(--hard-shadow)' }}
        aria-label="Full guides"
      >
        <p className="spec opacity-70">Need the full fix?</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold sm:text-3xl">
          Tips explain the symptom. Guides walk the whole job.
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed opacity-90">
          Every tip links to its full step-by-step guide with safety warning, tools
          checklist, diagnosis table, and clear stop conditions.
        </p>
        <Link href="/#guide-index" className="btn-primary mt-5">
          Browse all guides <ArrowRight size={16} aria-hidden />
        </Link>
      </section>

      <AdSlot unit="box" />

      <section className="panel mt-12 p-6 sm:p-8" aria-label="How tips are checked">
        <p className="spec text-accentdark">Researched, not guessed</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold text-ink">
          Source-verified, honestly labeled
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          These tips are compiled from manufacturer instructions and official guidance,
          written in our own words with sources linked on every page. General information
          only — nobody here can diagnose or fix your specific home.
        </p>
        <Link
          href="/editorial-policy/"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accentdark no-underline hover:underline hover:underline-offset-4"
        >
          How content is verified <ArrowRight size={15} aria-hidden />
        </Link>
      </section>

      <AdSlot unit="leaderboard2" />
    </div>
  );
}
