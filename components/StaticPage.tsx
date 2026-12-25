import { Children, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import { siteConfig } from '@/lib/site-config';

/**
 * Handbook document shell for About / legal / policy pages.
 * The panel spans the full container width (same edges as header,
 * footer and home); a spec rail sits beside the prose so nothing
 * is a narrow orphan column.
 */
export default function StaticPage({
  eyebrow = 'From the handbook',
  title,
  intro,
  updated,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  updated?: string;
  children: ReactNode;
}) {
  // Split prose into thirds so ad slots sit between real content.
  const blocks = Children.toArray(children);
  const third = Math.max(1, Math.ceil(blocks.length / 3));
  const part1 = blocks.slice(0, third);
  const part2 = blocks.slice(third, third * 2);
  const part3 = blocks.slice(third * 2);
  return (
    <div className="wrap py-10 sm:py-12">
      <p className="spec text-accentdark">{eyebrow}</p>
      <h1 className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>
      {intro ? (
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink2">{intro}</p>
      ) : null}

      <div className="panel mt-8 grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="border-b border-dashed border-linestrong bg-paper2 p-5 sm:p-6 lg:border-r lg:border-b-0">
          <p className="spec text-muted">Document</p>
          <p className="mt-2 font-display text-lg leading-snug font-semibold text-ink">{title}</p>
          {updated ? <p className="spec mt-3 text-muted">Last updated · {updated}</p> : null}
          <hr className="cutline my-5" />
          <p className="flex items-start gap-2 text-sm leading-relaxed text-ink2">
            <ShieldAlert size={16} className="mt-0.5 flex-none text-accentdark" aria-hidden />
            <span>{siteConfig.author.note}</span>
          </p>
          <hr className="cutline my-5" />
          <p className="spec text-muted">Guides only</p>
          <p className="mt-2 text-sm leading-relaxed text-ink2">
            This site publishes guides only and does not offer personal repair advice or
            support replies.
          </p>
          <Link
            href="/#guide-index"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-green no-underline hover:underline hover:underline-offset-4"
          >
            Browse the guide index <ArrowRight size={15} aria-hidden />
          </Link>
        </aside>
        <div className="prose-body min-w-0 p-5 leading-relaxed sm:p-8">
          {part1}
          <AdSlot unit="box" />
          {part2}
          <AdSlot unit="leaderboard" />
          {part3}
        </div>
      </div>
      <AdSlot unit="native" />

      <section className="panel mt-12 p-6 sm:p-8" aria-label="Browse the handbook">
        <p className="spec text-accentdark">The handbook</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold text-ink">
          Guides first, safety always
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Step-by-step guides and short repair tips, compiled from manufacturer and
          official sources with a safety warning and clear stop conditions on every page.
        </p>
        <Link href="/#guide-index" className="btn-primary mt-5">
          Browse all guides <ArrowRight size={16} aria-hidden />
        </Link>
      </section>

      <AdSlot unit="leaderboard2" />
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2>{children}</h2>;
}
