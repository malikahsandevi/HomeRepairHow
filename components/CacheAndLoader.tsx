'use client';

/**
 * Cache system + loading experience wiring:
 *  - registers the service worker (production only) so repeat
 *    visits load from the reader's browser cache;
 *  - dismisses the branded first-load screen the moment the page
 *    is hydrated (content is already in the DOM underneath — the
 *    loader is only an overlay, shown once per session);
 *  - fades diagrams in gently as they enter the viewport
 *    (skipped entirely under prefers-reduced-motion).
 */

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (!('serviceWorker' in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        // Cache is an enhancement — the site works without it.
      });
    };
    if (document.readyState === 'complete') register();
    else {
      window.addEventListener('load', register, { once: true });
      return () => window.removeEventListener('load', register);
    }
  }, []);
  return null;
}

export function LoaderGate() {
  useEffect(() => {
    const loader = document.getElementById('hrh-loader');
    if (!loader) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem('hrh-loader-seen') === '1';
      sessionStorage.setItem('hrh-loader-seen', '1');
    } catch {
      // Storage unavailable — still dismiss immediately below.
    }
    if (seen) {
      loader.classList.add('hrh-loader-done');
      return;
    }
    // Content is hydrated and ready: fade the overlay out now,
    // never artificially delay. CSS also auto-hides it as a
    // fallback if anything here fails. The node stays in the DOM
    // (hidden) — removing a React-rendered node breaks client
    // navigation reconciliation.
    const raf = requestAnimationFrame(() => {
      loader.classList.add('hrh-loader-done');
    });
    return () => cancelAnimationFrame(raf);
  }, []);
  return null;
}

export function VisualReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const visuals = Array.from(
      document.querySelectorAll<SVGSVGElement>('.guide-visual:not(.reveal-in)'),
    );
    if (!visuals.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('reveal-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 600px 0px' },
    );
    for (const visual of visuals) {
      const rect = visual.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) visual.classList.add('reveal-pending');
      observer.observe(visual);
    }
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
