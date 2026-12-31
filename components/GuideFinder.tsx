'use client';

import { useMemo, useRef, useState } from 'react';
import { ListFilter, RotateCcw, Search, SearchX, X } from 'lucide-react';
import GuideRow, { type GuideIndexItem } from '@/components/GuideRow';
import { GuideBadge } from '@/components/ContentBadge';
import Link from 'next/link';
import type { CategorySlug } from '@/lib/guides';

interface CategoryTab {
  slug: CategorySlug;
  name: string;
  count: number;
}

const PROBLEM_CHIPS = ['Toilet', 'Drain', 'Shower', 'Drywall', 'Caulk', 'Door', 'Outlet', 'Alarm'];

/**
 * "What's broken?" finder + the guide index (table of contents).
 * Search text and category tabs filter the index together, live.
 */
export default function GuideFinder({
  items,
  categories,
}: {
  items: GuideIndexItem[];
  categories: CategoryTab[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | CategorySlug>('all');
  const indexRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      const haystack = `${item.title} ${item.description} ${item.categoryName}`.toLowerCase();
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [items, query, category]);

  function pickChip(chip: string) {
    setQuery(chip);
    setCategory('all');
    indexRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function reset() {
    setQuery('');
    setCategory('all');
  }

  const tabCls = (active: boolean) =>
    `flex-none rounded-full border-[1.5px] px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors ${
      active
        ? 'border-ink bg-ink text-paper'
        : 'border-linestrong bg-card text-ink2 hover:border-ink hover:bg-accentsoft hover:text-accentdark'
    }`;

  return (
    <>
      {/* Finder strip */}
      <section className="wrap" aria-label="Find a guide">
        <div className="panel p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <GuideBadge label="Guides only" />
              <h2 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
                What&rsquo;s broken?
              </h2>
            </div>
            <p className="spec text-muted" aria-live="polite">
              Showing {filtered.length} of {items.length} guides · tips are on the{' '}
              <Link href="/blog/" className="font-semibold text-accentdark underline underline-offset-2">Repair Tips blog</Link>
            </p>
          </div>

          <div className="relative mt-4">
            <Search
              size={20}
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search step-by-step guides — “running toilet”, “GFCI”…"
              aria-label="Search repair guides"
              className="h-14 w-full appearance-none rounded-[6px] border-[1.5px] border-ink bg-paper pr-12 pl-12 text-base text-ink placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[5px] border border-linestrong bg-card text-ink transition-colors hover:bg-accentsoft hover:text-accentdark"
              >
                <X size={17} aria-hidden />
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="spec mr-1 text-muted">Common problems</span>
            {PROBLEM_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => pickChip(chip)}
                aria-pressed={query.toLowerCase() === chip.toLowerCase()}
                className={`rounded-full border border-dashed px-3 py-1.5 text-sm font-medium transition-colors ${
                  query.toLowerCase() === chip.toLowerCase()
                    ? 'border-ink bg-accent text-[var(--on-accent)]'
                    : 'border-linestrong bg-paper text-ink2 hover:border-accent hover:bg-accentsoft hover:text-accentdark'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Guide index — the manual's table of contents */}
      <section className="wrap mt-10 scroll-mt-24" id="guide-index" aria-label="Guide index">
        <div ref={indexRef} className="panel overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b-[1.5px] border-ink bg-paper2 px-4 py-4 sm:px-5">
            <div>
              <GuideBadge label="Handbook table of contents" />
              <h2 className="mt-0.5 font-display text-2xl font-semibold text-ink">Step-by-step guide index</h2>
            </div>
            <div
              className="chip-scroll -mx-1 flex w-full min-w-0 items-center gap-2 overflow-x-auto px-1 py-1 xl:w-auto"
              role="group"
              aria-label="Filter guides by chapter"
            >
              <ListFilter size={17} className="flex-none text-muted" aria-hidden />
              <button type="button" onClick={() => setCategory('all')} aria-pressed={category === 'all'} className={tabCls(category === 'all')}>
                All guides
              </button>
              {categories.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setCategory(c.slug)}
                  aria-pressed={category === c.slug}
                  className={tabCls(category === c.slug)}
                >
                  {c.name} · {c.count}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="divide-y divide-dashed divide-line">
              {filtered.map((item) => (
                <GuideRow key={item.slug} item={item} />
              ))}
            </div>
          ) : (
            <div className="px-5 py-12 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-[6px] border-[1.5px] border-ink bg-accentsoft text-accentdark">
                <SearchX size={26} aria-hidden />
              </span>
              <p className="mt-4 font-display text-xl font-semibold text-ink">
                No guide matches that yet
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                Nothing in the index fits
                {query ? (
                  <>
                    {' '}
                    “<strong className="text-ink">{query}</strong>”
                  </>
                ) : null}
                {category !== 'all' ? ' in this chapter' : ''}. Try a shorter word — “toilet”,
                “door”, “drain” — or browse the full index.
              </p>
              <button type="button" onClick={reset} className="btn-primary mt-5">
                <RotateCcw size={16} aria-hidden /> Show all {items.length} guides
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
