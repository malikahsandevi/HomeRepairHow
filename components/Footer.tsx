import Link from 'next/link';
import { Hammer, ShieldAlert } from 'lucide-react';
import { activeCategories } from '@/lib/guides';
import { siteConfig } from '@/lib/site-config';

export default function Footer() {
  const year = 2026;
  return (
    <footer className="mt-16 border-t border-line bg-ink text-white">
      <div className="wrap grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2.5 font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
              <Hammer size={19} strokeWidth={2.2} aria-hidden />
            </span>
            <span className="text-lg">
              HomeRepair<span className="text-amber-400">How</span>
            </span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
            {siteConfig.tagline}. Every guide is researched from manufacturer and official
            sources, with safety warnings first.
          </p>
          <p className="mt-3 flex items-start gap-2 text-sm text-slate-300">
            <ShieldAlert size={16} className="mt-0.5 shrink-0 text-amber-400" aria-hidden />
            <span>
              {siteConfig.author.note} For electrical, gas, or structural work, always hire a
              licensed professional.
            </span>
          </p>
        </div>

        <nav aria-label="Categories">
          <p className="text-sm font-semibold tracking-wide text-slate-400 uppercase">Categories</p>
          <ul className="mt-3 space-y-2 text-sm">
            {activeCategories().map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}/`} className="text-slate-200 no-underline hover:text-white hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Site">
          <p className="text-sm font-semibold tracking-wide text-slate-400 uppercase">Site</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              ['/about/', 'About'],
              ['/editorial-policy/', 'Editorial Policy'],
              ['/contact/', 'Contact'],
              ['/privacy-policy/', 'Privacy Policy'],
              ['/terms/', 'Terms of Use'],
              ['/disclaimer/', 'Disclaimer'],
              ['/affiliate-disclosure/', 'Affiliate Disclosure'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-slate-200 no-underline hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-4 text-xs text-slate-400">
          © {year} {siteConfig.name}. Guides are general information, not professional advice.
          Always follow the instructions for your specific product and local codes.
        </div>
      </div>
    </footer>
  );
}
