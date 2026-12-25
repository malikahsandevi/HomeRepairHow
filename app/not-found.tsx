import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Hammer } from 'lucide-react';
import { guides } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist on HomeRepairHow.',
};

export default function NotFound() {
  return (
    <div className="wrap py-16">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
          <Hammer size={26} aria-hidden />
        </span>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 leading-relaxed text-muted">
          That page does not exist — it may have moved, or the link may have a typo. Try one of
          these guides instead:
        </p>
        <ul className="mx-auto mt-6 max-w-md space-y-2 text-left">
          {guides.slice(0, 5).map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}/`}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-card px-4 py-3 text-sm font-semibold text-ink no-underline hover:text-brand-dark"
              >
                {g.title}
                <ArrowRight size={15} className="shrink-0 text-brand" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white no-underline hover:bg-brand-dark"
        >
          Go to the home page <ArrowRight size={15} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
