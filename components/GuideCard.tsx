import Link from 'next/link';
import { ArrowRight, Clock, Gauge } from 'lucide-react';
import { getCategory, type Guide } from '@/lib/guides';

export default function GuideCard({ guide }: { guide: Guide }) {
  const category = getCategory(guide.category);
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-[0_1px_2px_rgba(28,36,48,0.05)] transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(28,36,48,0.25)]">
      <p className="text-xs font-semibold tracking-wide text-brand uppercase">{category?.name}</p>
      <h3 className="mt-2 text-lg leading-snug font-bold text-ink">
        <Link href={`/guides/${guide.slug}/`} className="no-underline hover:text-brand-dark">
          {guide.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{guide.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Clock size={14} aria-hidden /> {guide.time}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Gauge size={14} aria-hidden /> {guide.difficulty}
        </span>
      </div>
      <Link
        href={`/guides/${guide.slug}/`}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark no-underline hover:underline"
      >
        Read the guide <ArrowRight size={15} aria-hidden />
      </Link>
    </article>
  );
}
