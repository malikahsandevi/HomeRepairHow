'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, BadgeCheck, Clock, Search, SearchX, X } from 'lucide-react';
import TipVisual from '@/components/TipVisual';
import { BLOG_CATEGORIES, BLOG_DATE, blogPosts, readingMinutes, type BlogPost } from '@/lib/blog';
import { formatDate } from '@/components/GuideRow';

export function BlogCard({ post, index }: { post: BlogPost; index?: number }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group flex flex-col overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-card no-underline transition-transform hover:-translate-y-0.5"
      style={{ boxShadow: 'var(--hard-shadow-sm)' }}
    >
      <span className="dotgrid relative block border-b border-dashed border-linestrong bg-paper2 px-4 pt-3">
        <TipVisual visual={post.visual} variant="thumb" decorative className="mx-auto max-h-36 w-auto" />
        {index !== undefined && (
          <span className="absolute top-2.5 left-2.5 flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-ink bg-accent font-mono text-xs font-bold tabular-nums" style={{ color: 'var(--on-accent)' }}>
            {index + 1}
          </span>
        )}
      </span>
      <span className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="spec text-accentdark">{post.category}</span>
        <span className="mt-1.5 font-display text-xl leading-snug font-semibold text-ink group-hover:text-accentdark">
          {post.title}
        </span>
        <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink2">{post.description}</span>
        <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-xs font-semibold text-muted">
          <span className="inline-flex items-center gap-1"><Clock size={13} aria-hidden /> {readingMinutes(post)} min read</span>
          <span className="inline-flex items-center gap-1 text-green"><BadgeCheck size={13} aria-hidden /> Source-verified</span>
          <span className="ml-auto inline-flex items-center gap-1 text-accentdark">
            Read tip <ArrowRight size={14} aria-hidden />
          </span>
        </span>
      </span>
    </Link>
  );
}

export default function BlogFinder() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      return `${p.title} ${p.description} ${p.category} ${p.tags.join(' ')}`.toLowerCase().includes(q);
    });
  }, [query, category]);

  return (
    <div>
      <div className="panel p-5 sm:p-6">
        <label htmlFor="blog-search" className="spec text-accentdark">
          Find a tip
        </label>
        <div className="relative mt-2.5">
          <Search size={19} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Try "toilet", "caulk", "breaker", "draft"…'
            className="w-full rounded-[6px] border-[1.5px] border-ink bg-paper py-3 pr-11 pl-11 text-base text-ink placeholder:text-muted"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-linestrong bg-card text-ink2 transition-colors hover:bg-accentsoft hover:text-accentdark"
            >
              <X size={15} aria-hidden />
            </button>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          {['All', ...BLOG_CATEGORIES].map((c) => {
            const count = c === 'All' ? blogPosts.length : blogPosts.filter((p) => p.category === c).length;
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={active}
                className={`rounded-full border-[1.5px] px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-ink bg-accent text-[var(--on-accent)]'
                    : 'border-linestrong bg-card text-ink2 hover:border-ink hover:bg-accentsoft hover:text-accentdark'
                }`}
              >
                {c} · {count}
              </button>
            );
          })}
          <span className="spec ml-auto text-muted" aria-live="polite">
            Showing {filtered.length} of {blogPosts.length} tips
          </span>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="panel-soft mt-6 p-8 text-center">
          <SearchX size={34} className="mx-auto text-accentdark" aria-hidden />
          <p className="mt-3 font-display text-2xl font-semibold text-ink">No tip matches that yet</p>
          <p className="mx-auto mt-2 max-w-md text-ink2">
            Try a shorter word — “toilet”, “door”, “paint” — or clear the filter to see all{' '}
            {blogPosts.length} tips.
          </p>
          <button
            type="button"
            onClick={() => { setQuery(''); setCategory('All'); }}
            className="btn-primary mt-5"
          >
            Show all tips
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <BlogCard key={post.slug} post={post} index={blogPosts.indexOf(post)} />
          ))}
        </div>
      )}

      <p className="mt-8 text-center text-sm text-muted">
        All tips reviewed {formatDate(BLOG_DATE)} · Compiled from manufacturer and official
        sources · General information only — we can’t advise on or fix your specific home.
      </p>
    </div>
  );
}
