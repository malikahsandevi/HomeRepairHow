import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Hammer } from 'lucide-react';
import GuideRow from '@/components/GuideRow';
import { guides } from '@/lib/guides';
import { toIndexItem } from '@/lib/index-items';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist on HomeRepairHow.',
};

export default function NotFound() {
  return (
    <div className="wrap py-10 sm:py-14">
      <div className="dotgrid panel p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0 max-w-2xl">
            <span className="stamp text-accentdark">Missing page</span>
            <p className="mt-5 font-mono text-6xl font-bold tracking-tight text-ink tabular-nums sm:text-7xl">
              404
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
              That page is not in the manual
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-ink2">
              The page may have moved, or the link may have a typo. The guides below are the most
              useful places to start — or search the full index from the home page.
            </p>
            <Link href="/#guide-index" className="btn-primary mt-6">
              Search all {guides.length} guides <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          <span
            className="flex h-20 w-20 flex-none items-center justify-center rounded-[6px] border-[1.5px] border-ink bg-accent"
            style={{ color: 'var(--on-accent)', boxShadow: 'var(--hard-shadow-sm)' }}
          >
            <Hammer size={38} aria-hidden />
          </span>
        </div>
      </div>

      <section className="mt-10" aria-label="Popular guides">
        <p className="spec text-accentdark">From the index</p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-ink">Start with one of these</h2>
        <div className="panel mt-5 divide-y divide-dashed divide-line overflow-hidden">
          {guides.slice(0, 5).map((g) => (
            <GuideRow key={g.slug} item={toIndexItem(g.slug)} />
          ))}
        </div>
      </section>
    </div>
  );
}
