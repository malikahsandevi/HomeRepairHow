'use client';

import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '@/lib/site-config';

export type AdUnit =
  | 'leaderboard'
  | 'leaderboard2'
  | 'native'
  | 'box'
  | 'box2'
  | 'railLeft'
  | 'railRight';

// Banner units read the global `atOptions` when their invoke script
// loads, so two banners injecting at once can steal each other's
// options. Serialize banner injections page-wide: one at a time,
// waiting for its iframe (or a short timeout) before the next.
let bannerQueue: Promise<void> = Promise.resolve();
function enqueueBanner(task: () => Promise<void>) {
  bannerQueue = bannerQueue.then(task, task);
  return bannerQueue;
}
type ScreenSize = 'mobile' | 'tablet' | 'desktop';

function screenSize(): ScreenSize {
  if (typeof window === 'undefined') return 'desktop';
  if (window.matchMedia('(max-width: 767px)').matches) return 'mobile';
  if (window.matchMedia('(max-width: 1199px)').matches) return 'tablet';
  return 'desktop';
}

/**
 * One Adsterra slot. Rules (owner's Debtvia ad rules):
 * - renders NOTHING while ads are disabled or the unit code is empty;
 * - per-screen unit code (mobile / tablet / desktop sizes);
 * - lazy: code is injected only when the slot nears the viewport;
 * - completely invisible (zero height, no label/border/space) until
 *   an ad actually fills, then it expands and never disappears;
 * - print hides ads.
 */
export default function AdSlot({ unit, className = '' }: { unit: AdUnit; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const injected = useRef(false);
  const [filled, setFilled] = useState(false);
  const { enabled, units } = siteConfig.ads.adsterra;
  // Second slots fall back to the primary unit's code until unique
  // repeat units are created in Adsterra and pasted into config.
  const fallback =
    unit === 'leaderboard2' ? units.leaderboard : unit === 'box2' ? units.box : null;
  const own = units[unit] as Record<ScreenSize, string>;
  const codes = (own.mobile || own.tablet || own.desktop ? own : fallback ?? own) as Record<
    ScreenSize,
    string
  >;
  const hasAnyCode = Boolean(codes.mobile || codes.tablet || codes.desktop);

  useEffect(() => {
    if (!enabled || !hasAnyCode || injected.current) return;
    const el = ref.current;
    if (!el) return;

    let observer: IntersectionObserver | null = null;
    let poll: ReturnType<typeof setInterval> | null = null;
    let mutation: MutationObserver | null = null;

    const checkFill = () => {
      // An ad counts as filled when real content with height appears.
      const h = el.scrollHeight;
      const media = el.querySelector('iframe, img, ins, table, div');
      if (h > 12 && media) {
        setFilled(true);
        if (poll) clearInterval(poll);
        mutation?.disconnect();
      }
    };

    const doInject = (): Promise<void> => {
      if (injected.current) return Promise.resolve();
      // Rails only exist on wide desktop; never load them below that.
      if (
        (unit === 'railLeft' || unit === 'railRight') &&
        !window.matchMedia('(min-width: 1600px)').matches
      ) {
        return Promise.resolve();
      }
      injected.current = true;
      const code = codes[screenSize()] || codes.desktop || codes.tablet || codes.mobile;
      if (!code) return Promise.resolve();
      // Inject markup, recreating <script> tags so they execute in order
      // (Adsterra units are an atOptions script + an invoke.js script).
      const template = document.createElement('template');
      template.innerHTML = code.trim();
      for (const node of Array.from(template.content.childNodes)) {
        if (node instanceof HTMLScriptElement) {
          const script = document.createElement('script');
          for (const attr of Array.from(node.attributes)) {
            script.setAttribute(attr.name, attr.value);
          }
          script.text = node.text;
          el.appendChild(script);
        } else {
          el.appendChild(node.cloneNode(true));
        }
      }
      mutation = new MutationObserver(checkFill);
      mutation.observe(el, { childList: true, subtree: true, attributes: true });
      poll = setInterval(checkFill, 500);
      setTimeout(() => {
        if (poll) clearInterval(poll);
        checkFill();
      }, 30000);
      checkFill();
      // Resolve once this banner's iframe lands (or after 2.5s) so the
      // next queued banner can safely set its own atOptions.
      return new Promise<void>((resolve) => {
        const started = Date.now();
        const wait = setInterval(() => {
          if (el.querySelector('iframe') || Date.now() - started > 2500) {
            clearInterval(wait);
            resolve();
          }
        }, 100);
      });
    };

    const inject = () => {
      if (injected.current) return;
      if (unit === 'native') {
        void doInject();
      } else {
        void enqueueBanner(doInject);
      }
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          inject();
          observer?.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(el);
    // Fallback for fast scrolling: a zero-height slot can jump past the
    // observer between frames, so also check position on scroll.
    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 600) {
        inject();
        window.removeEventListener('scroll', checkPosition);
        observer?.disconnect();
      }
    };
    window.addEventListener('scroll', checkPosition, { passive: true });
    checkPosition();
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', checkPosition);
      if (poll) clearInterval(poll);
      mutation?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, hasAnyCode, unit]);

  if (!enabled || !hasAnyCode) return null;

  return (
    <div
      ref={ref}
      aria-hidden={!filled}
      className={`ad-slot ad-slot--${unit} ${filled ? 'filled' : ''} ${className}`}
    />
  );
}

/**
 * Left/right sticky rails, wide desktop only (>=1600px so they never
 * squeeze the 76rem content column). They live inside <main>, so they
 * stick within the content zone and stop before the footer — never in
 * the header, hero, or footer. Invisible until an ad fills.
 */
export function AdRails() {
  const { enabled, units } = siteConfig.ads.adsterra;
  const left = enabled && Boolean(units.railLeft.desktop);
  const right = enabled && Boolean(units.railRight.desktop);
  if (!left && !right) return null;
  return (
    <>
      {left && (
        <div className="ad-rail ad-rail--left" aria-hidden>
          <div className="ad-rail-sticky">
            <AdSlot unit="railLeft" />
          </div>
        </div>
      )}
      {right && (
        <div className="ad-rail ad-rail--right" aria-hidden>
          <div className="ad-rail-sticky">
            <AdSlot unit="railRight" />
          </div>
        </div>
      )}
    </>
  );
}
