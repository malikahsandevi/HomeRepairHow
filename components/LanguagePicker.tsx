'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, LoaderCircle, Search } from 'lucide-react';
import { LANGUAGES, languageByCode, type SiteLanguage } from '@/lib/languages';

/**
 * Language picker + real page translation (owner order 2026-12-25:
 * "languages add karo 40 + or translate bhi ho site").
 *
 * How it works, static export with no backend and no paid API:
 * - The Google Translate website element does the actual translating
 *   of the whole page (guides, blog, UI). Our own custom dropdown is
 *   the only visible control; Google's banner/gadget chrome is hidden
 *   in globals.css, with a small attribution line in the picker.
 * - The translate script is lazy: English visitors load nothing extra.
 *   It loads on first picker open, or immediately when a non-English
 *   googtrans cookie already exists (returning translated visitor).
 * - Choosing a language sets the googtrans cookie (/en/<code>) so the
 *   choice persists across pages and reloads, then drives the
 *   element's own combo box so the current page translates in place.
 *   Choosing English clears the cookie and reloads, which reliably
 *   restores the original text.
 * - RTL languages set dir="rtl" + lang on <html>; the pre-paint script
 *   in app/layout.tsx applies the same from the cookie before first
 *   paint so there is no direction flash.
 */

const COOKIE = 'googtrans';
const SYNC_EVENT = 'hrh-language-change';

declare global {
  interface Window {
    hrhTranslateInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: Record<string, unknown>,
          elementId: string,
        ) => unknown;
      };
    };
  }
}

function readCookieLanguage(): string {
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([^;]+)/);
  if (!match) return 'en';
  const code = decodeURIComponent(match[1]);
  return LANGUAGES.some((l) => l.code === code) ? code : 'en';
}

function setCookieLanguage(code: string) {
  const host = window.location.hostname;
  if (code === 'en') {
    // Clear every variant Google may have written.
    const past = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = `${COOKIE}=;path=/;${past}`;
    document.cookie = `${COOKIE}=;path=/;domain=${host};${past}`;
    document.cookie = `${COOKIE}=;path=/;domain=.${host};${past}`;
    return;
  }
  document.cookie = `${COOKIE}=/en/${code};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`;
}

function applyDirection(lang: SiteLanguage) {
  const root = document.documentElement;
  root.lang = lang.htmlLang;
  root.dir = lang.rtl ? 'rtl' : 'ltr';
}

let scriptRequested = false;
function loadTranslateScript() {
  if (scriptRequested || document.querySelector('script[data-hrh-translate]')) return;
  scriptRequested = true;
  window.hrhTranslateInit = () => {
    if (!window.google?.translate) return;
    new window.google.translate.TranslateElement(
      {
        pageLanguage: 'en',
        includedLanguages: LANGUAGES.map((l) => l.code).join(','),
        autoDisplay: false,
      },
      'google_translate_element',
    );
  };
  const script = document.createElement('script');
  script.src = 'https://translate.google.com/translate_a/element.js?cb=hrhTranslateInit';
  script.async = true;
  script.dataset.hrhTranslate = '1';
  document.head.appendChild(script);
}

/** Drive the element's combo box; resolves false if it never appears. */
function driveCombo(code: string): Promise<boolean> {
  return new Promise((resolve) => {
    const started = Date.now();
    const tick = () => {
      const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
      if (combo) {
        if (combo.value !== code) {
          combo.value = code;
          combo.dispatchEvent(new Event('change', { bubbles: true }));
        }
        resolve(true);
        return;
      }
      if (Date.now() - started > 10000) {
        resolve(false);
        return;
      }
      window.setTimeout(tick, 150);
    };
    tick();
  });
}

export default function LanguagePicker({ variant = 'header' }: { variant?: 'header' | 'menu' }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [current, setCurrent] = useState<SiteLanguage>(LANGUAGES[0]);
  const [busy, setBusy] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Initial state from cookie; a translated visitor gets the script
  // right away so the page re-translates, English loads nothing.
  useEffect(() => {
    const code = readCookieLanguage();
    const lang = languageByCode(code);
    setCurrent(lang);
    applyDirection(lang);
    if (code !== 'en') loadTranslateScript();
    const onSync = (e: Event) => {
      setCurrent(languageByCode((e as CustomEvent<string>).detail));
    };
    window.addEventListener(SYNC_EVENT, onSync);
    return () => window.removeEventListener(SYNC_EVENT, onSync);
  }, []);

  // Close on outside click / Escape; focus search when opened.
  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.native.toLowerCase().includes(q) ||
        l.code.toLowerCase() === q,
    );
  }, [query]);

  function toggleOpen() {
    // First open is the lazy-load trigger for English visitors.
    if (!open) loadTranslateScript();
    setOpen((v) => !v);
    setQuery('');
  }

  async function choose(lang: SiteLanguage) {
    setOpen(false);
    setQuery('');
    if (lang.code === current.code) return;
    setCurrent(lang);
    applyDirection(lang);
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: lang.code }));
    setCookieLanguage(lang.code);
    if (lang.code === 'en') {
      // Reload restores the original English text reliably.
      window.location.reload();
      return;
    }
    setBusy(true);
    loadTranslateScript();
    const ok = await driveCombo(lang.code);
    setBusy(false);
    if (!ok) {
      // Script blocked/slow: the cookie is set, so a reload lets the
      // element translate from the cookie on init.
      window.location.reload();
    }
  }

  const isMenu = variant === 'menu';

  return (
    <div
      ref={rootRef}
      className={`notranslate relative ${isMenu ? 'w-full' : 'hidden flex-none sm:block'}`}
      translate="no"
    >
      <button
        type="button"
        onClick={toggleOpen}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choose language"
        title="Choose language"
        className={
          isMenu
            ? 'flex min-h-11 w-full items-center gap-2.5 rounded-[6px] border-[1.5px] border-ink bg-card px-3.5 py-2.5 text-sm font-semibold text-ink shadow-[var(--hard-shadow-sm)] transition-colors hover:bg-accentsoft'
            : 'flex h-11 items-center gap-1.5 rounded-[6px] border-[1.5px] border-ink bg-card px-2.5 text-sm font-semibold text-ink shadow-[var(--hard-shadow-sm)] transition-colors hover:bg-accentsoft min-[420px]:px-3'
        }
      >
        {busy ? (
          <LoaderCircle size={18} className="flex-none animate-spin text-accentdark" aria-hidden />
        ) : (
          <Globe size={18} className="flex-none text-accentdark" aria-hidden />
        )}
        <span className={isMenu ? 'min-w-0 flex-1 truncate text-start' : 'hidden max-w-28 truncate xl:block'}>
          {current.native}
        </span>
        {!isMenu && (
          <span className="font-mono text-[0.7rem] font-bold tracking-wide uppercase xl:hidden">
            {current.code}
          </span>
        )}
        {isMenu && <span className="spec flex-none text-muted">Language</span>}
        <ChevronDown
          size={15}
          aria-hidden
          className={`flex-none text-muted transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          className="lang-panel absolute top-[calc(100%+0.5rem)] z-50 w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-card shadow-[var(--hard-shadow)]"
          style={isMenu ? { insetInlineStart: 0 } : { insetInlineEnd: 0 }}
        >
          <div className="border-b border-dashed border-linestrong p-2.5">
            <div className="relative">
              <Search
                size={16}
                aria-hidden
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted"
                style={{ insetInlineStart: '0.65rem' }}
              />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search languages…"
                aria-label="Search languages"
                className="h-10 w-full rounded-[5px] border border-linestrong bg-paper text-sm text-ink placeholder:text-muted"
                style={{ paddingInlineStart: '2.1rem', paddingInlineEnd: '0.7rem' }}
              />
            </div>
          </div>

          <ul role="listbox" aria-label="Languages" className="lang-list max-h-72 overflow-y-auto p-1.5">
            {filtered.map((lang) => {
              const active = lang.code === current.code;
              return (
                <li key={lang.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    dir="ltr"
                    onClick={() => choose(lang)}
                    className={`flex w-full items-center gap-2.5 rounded-[5px] px-2.5 py-2 text-start text-sm transition-colors hover:bg-accentsoft ${
                      active ? 'bg-accentsoft font-bold text-accentdark' : 'font-medium text-ink'
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate text-left" lang={lang.htmlLang}>
                      {lang.native}
                    </span>
                    <span className="flex-none text-xs text-muted">{lang.name}</span>
                    {active && <Check size={16} className="flex-none text-accentdark" aria-hidden />}
                  </button>
                </li>
              );
            })}
            {filtered.length === 0 && (
              <li className="px-2.5 py-4 text-center text-sm text-muted">No language matches “{query}”.</li>
            )}
          </ul>

          <p className="border-t border-dashed border-linestrong px-3 py-2 text-[0.7rem] leading-snug text-muted">
            Machine translation by Google. English is the original — if a step reads
            unclearly, switch back to English.
          </p>
        </div>
      )}
    </div>
  );
}
