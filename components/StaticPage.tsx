import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, ShieldAlert } from 'lucide-react';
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
          <p className="spec text-muted">Questions or corrections</p>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="mt-2 flex items-start gap-2 text-sm font-semibold break-all text-accentdark no-underline hover:underline hover:underline-offset-4"
          >
            <Mail size={16} className="mt-0.5 flex-none" aria-hidden />
            {siteConfig.contactEmail}
          </a>
          <Link
            href="/#guide-index"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-green no-underline hover:underline hover:underline-offset-4"
          >
            Browse the guide index <ArrowRight size={15} aria-hidden />
          </Link>
        </aside>
        <div className="prose-body min-w-0 p-5 leading-relaxed sm:p-8">{children}</div>
      </div>
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2>{children}</h2>;
}
