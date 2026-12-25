'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bookmark, LayoutGrid, List, Trash2 } from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import GuideVisual from '@/components/GuideVisual';
import { DifficultyMeter, formatDateShort } from '@/components/GuideRow';
import { useAuth } from '@/lib/auth';
import { getCategory, getGuide } from '@/lib/guides';

type ViewMode = 'list' | 'grid';

export default function SavedGuides() {
  const { configured, user, loading, savedSlugs, savedLoaded, openLogin, toggleSave } = useAuth();
  const [view, setView] = useState<ViewMode>('list');

  useEffect(() => {
    const saved = localStorage.getItem('hrh-saved-view');
    if (saved === 'grid' || saved === 'list') setView(saved);
  }, []);

  function chooseView(v: ViewMode) {
    setView(v);
    localStorage.setItem('hrh-saved-view', v);
  }

  const savedGuides = savedSlugs
    .map((slug) => getGuide(slug))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  return (
    <div className="wrap py-10 sm:py-12">
      <p className="spec text-accentdark">Your shelf in the handbook</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
          Saved guides
        </h1>
        {configured && user && savedGuides.length > 0 && (
          <div
            className="flex overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-card"
            role="group"
            aria-label="Saved guides layout"
            style={{ boxShadow: 'var(--hard-shadow-sm)' }}
          >
            {(
              [
                ['list', List, 'List'],
                ['grid', LayoutGrid, 'Grid'],
              ] as const
            ).map(([mode, Icon, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => chooseView(mode)}
                aria-pressed={view === mode}
                className={`flex min-h-11 items-center gap-2 px-4 py-2 text-sm font-semibold transition-colors ${
                  view === mode ? 'bg-accent text-white' : 'text-ink2 hover:bg-accentsoft'
                }`}
                style={view === mode ? { color: 'var(--on-accent)' } : undefined}
              >
                <Icon size={16} aria-hidden /> {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {!configured ? (
        <div className="panel mt-8 p-6 text-center sm:p-10">
          <Bookmark size={34} className="mx-auto text-accentdark" aria-hidden />
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            Every guide is free to read
          </h2>
          <p className="mx-auto mt-2 max-w-md leading-relaxed text-muted">
            Pick a guide from the index and follow it step by step — safety warning first, tools
            checklist, and clear stop conditions on every page.
          </p>
          <Link href="/#guide-index" className="btn-primary mt-6">
            Browse all guides <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      ) : loading || (user && !savedLoaded) ? (
        <p className="spec mt-10 text-muted" aria-live="polite">Loading your saved guides…</p>
      ) : !user ? (
        <div className="panel mt-8 p-6 text-center sm:p-10">
          <Bookmark size={34} className="mx-auto text-accentdark" aria-hidden />
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            Log in to see your saved guides
          </h2>
          <p className="mx-auto mt-2 max-w-md leading-relaxed text-muted">
            An account is only for saving guides to read later. Every guide stays free without
            one.
          </p>
          <button type="button" onClick={openLogin} className="btn-primary mt-6">
            Log in
          </button>
        </div>
      ) : savedGuides.length === 0 ? (
        <div className="panel mt-8 p-6 text-center sm:p-10">
          <Bookmark size={34} className="mx-auto text-accentdark" aria-hidden />
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            Nothing saved yet
          </h2>
          <p className="mx-auto mt-2 max-w-md leading-relaxed text-muted">
            Tap “Save guide” on any guide and it will wait for you here — handy mid-repair with
            dusty hands.
          </p>
          <Link href="/#guide-index" className="btn-primary mt-6">
            Browse the guide index <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-3 text-muted" aria-live="polite">
            {savedGuides.length} {savedGuides.length === 1 ? 'guide' : 'guides'} saved to your
            account.
          </p>
          {view === 'list' ? (
            <div className="panel mt-6 divide-y divide-dashed divide-line overflow-hidden">
              {savedGuides.map((g) => (
                <div key={g.slug} className="flex items-stretch">
                  <Link
                    href={`/guides/${g.slug}/`}
                    className="guide-row group grid min-w-0 flex-1 grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-x-3.5 px-4 py-4 no-underline sm:grid-cols-[8.5rem_minmax(0,1fr)_auto] sm:gap-x-5 sm:px-5"
                  >
                    <span className="dotgrid block overflow-hidden rounded-[5px] border-[1.5px] border-ink bg-paper2">
                      <GuideVisual slug={g.slug} variant="thumb" decorative />
                    </span>
                    <span className="min-w-0">
                      <span className="spec block text-green">
                        {getCategory(g.category)?.name}
                      </span>
                      <span className="mt-1 block font-display text-lg leading-snug font-semibold text-ink group-hover:text-accentdark sm:text-xl">
                        {g.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted">
                        {g.description}
                      </span>
                    </span>
                    <span className="hidden flex-col items-end gap-1.5 text-xs font-medium whitespace-nowrap text-muted sm:flex">
                      <span>{g.time}</span>
                      <DifficultyMeter difficulty={g.difficulty} />
                      <span>Reviewed {formatDateShort(g.updated)}</span>
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSave(g.slug)}
                    aria-label={`Remove ${g.title} from saved guides`}
                    className="flex w-12 flex-none items-center justify-center text-muted transition-colors hover:bg-dangersoft hover:text-danger"
                  >
                    <Trash2 size={18} aria-hidden />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {savedGuides.map((g) => (
                <article key={g.slug} className="panel-soft group overflow-hidden">
                  <Link href={`/guides/${g.slug}/`} className="block no-underline">
                    <span className="dotgrid block border-b border-dashed border-linestrong bg-paper2 px-4 pt-3">
                      <GuideVisual slug={g.slug} variant="thumb" decorative />
                    </span>
                    <span className="block p-5 pb-3">
                      <span className="spec block text-green">
                        {getCategory(g.category)?.name}
                      </span>
                      <span className="mt-1.5 block font-display text-xl leading-snug font-semibold text-ink group-hover:text-accentdark">
                        {g.title}
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted">
                        <span>{g.time}</span>
                        <DifficultyMeter difficulty={g.difficulty} />
                      </span>
                    </span>
                  </Link>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => toggleSave(g.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-danger"
                    >
                      <Trash2 size={15} aria-hidden /> Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}

      <AdSlot unit="native" />
    </div>
  );
}
