'use client';

import { Moon, Sun } from 'lucide-react';

/**
 * Single icon theme button. The sun/moon diagonal swap is driven by
 * html[data-theme] in globals.css, so the button itself never
 * mismatches during hydration.
 */
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    // Freeze transitions so all colors swap together, not one by one.
    root.classList.add('theme-switching');
    root.dataset.theme = next;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => root.classList.remove('theme-switching'));
    });
    try {
      localStorage.setItem('hrh-theme', next);
    } catch {
      // Storage unavailable — theme still applies for this visit.
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className="icon-btn theme-btn"
    >
      <span className="icon-sun" aria-hidden>
        <Sun size={20} />
      </span>
      <span className="icon-moon" aria-hidden>
        <Moon size={20} />
      </span>
    </button>
  );
}
