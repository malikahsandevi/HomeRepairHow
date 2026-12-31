'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpenCheck, Hammer, Lightbulb, Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import LanguagePicker from '@/components/LanguagePicker';
import { HeaderAccount } from '@/lib/auth';
import { categoryIcons } from '@/components/category-icons';
import { activeCategories } from '@/lib/guides';

const SHORT_LABELS: Record<string, string> = {
  plumbing: 'Plumbing',
  'walls-and-drywall': 'Walls',
  'doors-and-hardware': 'Doors',
  electrical: 'Electrical',
};

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // Close the mobile menu on outside click and on Escape.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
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

  const categories = activeCategories();
  const navLinks = [
    { href: '/#guide-index', label: 'All guides', active: pathname === '/' },
    ...categories.map((c) => ({
      href: `/category/${c.slug}/`,
      label: SHORT_LABELS[c.slug] ?? c.name,
      active: pathname === `/category/${c.slug}/`,
    })),
    { href: '/blog/', label: 'Repair Tips', active: pathname.startsWith('/blog') },
    { href: '/about/', label: 'About', active: pathname === '/about/' },
  ];

  return (
    <header
      ref={headerRef}
      className="site-header sticky top-0 z-40 border-b-[1.5px] border-ink backdrop-blur"
      style={{ background: 'var(--header-bg)' }}
    >
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-2 min-[420px]:gap-3">
        <Link
          href="/"
          aria-label="HomeRepairHow — home"
          className="flex flex-none items-center gap-2 no-underline min-[420px]:gap-2.5"
          onClick={() => setOpen(false)}
        >
          <span
            className="flex h-9 w-9 flex-none items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-accent min-[420px]:h-10 min-[420px]:w-10"
            style={{ color: 'var(--on-accent)', boxShadow: 'var(--hard-shadow-sm)' }}
          >
            <Hammer size={20} strokeWidth={2.2} aria-hidden />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block font-display text-[0.75rem] font-bold tracking-tight whitespace-nowrap text-ink min-[420px]:text-[1.35rem] ">
              HomeRepair<span className="text-accentdark">How</span>
            </span>
            <span className="spec mt-1 hidden text-muted min-[420px]:block">
              The DIY repair handbook
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={l.active ? 'page' : undefined}
              className={`rounded-[5px] px-2.5 py-2 text-sm font-semibold whitespace-nowrap no-underline transition-colors hover:bg-accentsoft hover:text-accentdark min-[1440px]:px-3 ${
                l.active ? 'bg-accentsoft text-accentdark' : 'text-ink2'
              } ${l.href === '/blog/' ? 'ml-1 rounded-full border-[1.5px] border-ink bg-accent' : ''}`}
              style={l.href === '/blog/' ? { color: 'var(--on-accent)' } : undefined}
            >
              {l.href === '/blog/' && <Lightbulb size={14} className="mr-1 inline" aria-hidden />}
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-none items-center gap-1.5 min-[420px]:gap-2.5">
          <LanguagePicker />
          <HeaderAccount />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="icon-btn xl:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="menu-panel border-t border-dashed border-linestrong xl:hidden"
          style={{ background: 'var(--header-bg)' }}
        >
          <div className="wrap py-4">
            <LanguagePicker variant="menu" />
            <p className="spec mt-5 flex items-center gap-1.5 text-green"><BookOpenCheck size={14} aria-hidden /> Step-by-step guides</p>
            <ul className="mt-2 divide-y divide-dashed divide-line">
              {categories.map((c) => {
                const Icon = categoryIcons[c.slug];
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/category/${c.slug}/`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 py-3 font-display text-lg font-semibold text-ink no-underline hover:text-accentdark"
                    >
                      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[4px] border border-linestrong bg-greensoft text-green">
                        <Icon size={17} aria-hidden />
                      </span>
                      {c.name} guides
                      <ArrowUpRight size={17} className="ml-auto text-muted" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2.5 border-t border-dashed border-linestrong pt-4">
              <Link href="/#guide-index" onClick={() => setOpen(false)} className="btn-primary">
                All guides
              </Link>
              <Link href="/blog/" onClick={() => setOpen(false)} className="btn-ghost rounded-full border-accent bg-accentsoft">
                <Lightbulb size={15} aria-hidden /> Repair Tips blog
              </Link>
              <Link href="/about/" onClick={() => setOpen(false)} className="btn-ghost">
                About
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
