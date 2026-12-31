import Link from 'next/link';
import { ArrowRight, CalendarCheck, Clock } from 'lucide-react';
import GuideVisual from '@/components/GuideVisual';
import { GuideBadge } from '@/components/ContentBadge';
import type { CategorySlug } from '@/lib/guides';

export interface GuideIndexItem {
  slug: string;
  title: string;
  category: CategorySlug;
  categoryName: string;
  description: string;
  time: string;
  difficulty: 'Easy' | 'Moderate';
  updated: string;
  index: number; // 0-based position in the full guide index
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatDateShort(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function DifficultyMeter({ difficulty, showLabel = true }: { difficulty: 'Easy' | 'Moderate'; showLabel?: boolean }) {
  const filled = difficulty === 'Easy' ? 2 : 3;
  return (
    <span className="inline-flex items-center gap-2">
      <span className="meter" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} className={i < filled ? 'on' : undefined} />
        ))}
      </span>
      {showLabel && <span>{difficulty}</span>}
    </span>
  );
}

/**
 * One row of the manual's table of contents. Used on the home guide
 * index, category pages, related guides and the 404 page so guide
 * listings look the same everywhere — a contents list, never
 * service cards.
 */
export default function GuideRow({ item }: { item: GuideIndexItem }) {
  return (
    <Link
      href={`/guides/${item.slug}/`}
      className="guide-row group grid border-l-4 border-l-green grid-cols-[5.25rem_minmax(0,1fr)_1.25rem] items-center gap-x-3.5 gap-y-2 px-4 py-4 no-underline sm:grid-cols-[8.5rem_minmax(0,1fr)_auto_1.75rem] sm:gap-x-5 sm:px-5"
    >
      <span className="dotgrid relative block overflow-hidden rounded-[5px] border-[1.5px] border-ink bg-paper2">
        <GuideVisual slug={item.slug} variant="thumb" decorative />
        <span className="absolute top-1 left-1 rounded-[3px] border border-ink bg-card px-1.5 py-0.5 font-mono text-[0.65rem] font-bold text-ink tabular-nums">
          {String(item.index + 1).padStart(2, '0')}
        </span>
      </span>
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2"><GuideBadge /><span className="spec text-green">{item.categoryName}</span></span>
        <span className="mt-1 block font-display text-lg leading-snug font-semibold text-ink group-hover:text-accentdark sm:text-xl">
          {item.title}
        </span>
        <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted">
          {item.description}
        </span>
        <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted sm:hidden">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} aria-hidden /> {item.time}
          </span>
          <DifficultyMeter difficulty={item.difficulty} />
        </span>
      </span>
      <span className="hidden flex-col items-end gap-1.5 text-xs font-medium whitespace-nowrap text-muted sm:flex">
        <span className="inline-flex items-center gap-1.5">
          <Clock size={13} aria-hidden /> {item.time}
        </span>
        <DifficultyMeter difficulty={item.difficulty} />
        <span className="inline-flex items-center gap-1.5">
          <CalendarCheck size={13} aria-hidden /> Reviewed {formatDateShort(item.updated)}
        </span>
      </span>
      <ArrowRight size={20} className="row-arrow justify-self-end text-muted" aria-hidden />
    </Link>
  );
}
