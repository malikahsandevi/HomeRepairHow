import Link from 'next/link';
import { BookOpenCheck, Hammer, Lightbulb, ShieldAlert } from 'lucide-react';
import { categoryIcons } from '@/components/category-icons';
import { activeCategories, guides } from '@/lib/guides';
import { BLOG_CATEGORIES, blogPosts } from '@/lib/blog';
import { siteConfig } from '@/lib/site-config';

export default function Footer() {
  const year = 2026;
  const linkCls =
    'text-[0.9375rem] no-underline transition-colors hover:text-white hover:underline hover:underline-offset-4';
  return (
    <footer
      className="site-footer mt-20 border-t-[1.5px] border-ink"
      style={{ background: 'var(--green-panel)', color: 'var(--on-green)' }}
    >
      <div className="wrap grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
        <div>
          <p className="flex items-center gap-2.5">
            <span
              className="flex h-10 w-10 flex-none items-center justify-center rounded-[5px] border-[1.5px] border-black/50 bg-accent"
              style={{ color: 'var(--on-accent)' }}
            >
              <Hammer size={20} strokeWidth={2.2} aria-hidden />
            </span>
            <span className="font-display text-2xl font-bold tracking-tight">
              HomeRepair<span style={{ color: '#ffa26b' }}>How</span>
            </span>
          </p>
          <p className="spec mt-3 opacity-70">The DIY repair handbook · {guides.length} guides · {blogPosts.length} repair tips</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed opacity-90">
            Step-by-step guides for small home repairs, researched from manufacturer and official
            sources. Every guide starts with safety and tells you plainly when to call a licensed
            professional instead.
          </p>
          <p className="mt-4 flex max-w-md items-start gap-2 text-sm leading-relaxed opacity-90">
            <ShieldAlert size={16} className="mt-0.5 flex-none" style={{ color: '#ffa26b' }} aria-hidden />
            <span>
              {siteConfig.author.note} For electrical panel, gas, or structural work, always hire
              a licensed professional.
            </span>
          </p>
        </div>

        <nav aria-label="Guide chapters">
          <p className="spec flex items-center gap-1.5 opacity-90"><BookOpenCheck size={14} aria-hidden /> Step-by-step guides</p>
          <ul className="mt-4 space-y-2.5">
            {activeCategories().map((c) => {
              const Icon = categoryIcons[c.slug];
              return (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}/`} className={`${linkCls} inline-flex items-center gap-2.5`}>
                    <Icon size={16} className="flex-none opacity-80" aria-hidden />
                    {c.name} guides
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href="/#guide-index" className={`${linkCls} inline-flex items-center gap-2.5 font-semibold`}>
                <Hammer size={16} className="flex-none opacity-80" aria-hidden />
                All {guides.length} guides
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Repair Tips blog">
          <p className="spec flex items-center gap-1.5 opacity-90"><Lightbulb size={14} aria-hidden /> Repair Tips blog</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link href="/blog/" className={`${linkCls} font-semibold`}>
                All {blogPosts.length} short repair tips
              </Link>
            </li>
            {BLOG_CATEGORIES.map((c) => (
              <li key={c}>
                <Link href="/blog/" className={linkCls}>{c} tips</Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed opacity-70">Short blog articles — not step-by-step guides.</p>
        </nav>

        <nav aria-label="Site">
          <p className="spec opacity-70">The fine print</p>
          <ul className="mt-4 space-y-2.5">
            {[
              ['/about/', 'About'],
              ['/editorial-policy/', 'Editorial Policy'],
              ['/privacy-policy/', 'Privacy Policy'],
              ['/terms/', 'Terms of Use'],
              ['/disclaimer/', 'Disclaimer'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className={linkCls}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-dashed border-white/25">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-xs opacity-80">
          <p>
            © {year} {siteConfig.name}. Guides compiled from manufacturer and official sources.
            General information only — we can’t advise on or fix your specific home.
          </p>
          <p className="spec">Safety first · Tools list · Numbered steps · Know when to call a pro</p>
        </div>
      </div>
    </footer>
  );
}
