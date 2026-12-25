import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpenCheck, ShieldAlert, Wrench } from 'lucide-react';
import GuideCard from '@/components/GuideCard';
import JsonLd from '@/components/JsonLd';
import { activeCategories, guides, guidesInCategory } from '@/lib/guides';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'HomeRepairHow — Step-by-Step Home Repair Guides',
  description:
    'Safety-first, step-by-step home repair guides for US homeowners and renters: toilets, drains, drywall, doors, GFCI outlets, and smoke alarms.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: siteConfig.name,
          url: `${siteConfig.siteUrl}/`,
          description: siteConfig.description,
          founder: { '@type': 'Person', name: siteConfig.author.name },
        }}
      />

      <section className="border-b border-line bg-ink text-white">
        <div className="wrap py-14 md:py-20">
          <p className="text-sm font-semibold tracking-wide text-amber-400 uppercase">
            Home repair, explained step by step
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">
            Fix the small stuff at home — safely, and in the right order.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
            Clear guides for US homeowners and renters, researched from manufacturer and official
            sources. Every guide starts with safety, lists the tools you need, and tells you
            plainly when to call a licensed professional instead.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: ShieldAlert,
                title: 'Safety first',
                text: 'Shutoffs, warnings, and professional-referral lines at the top of every guide.',
              },
              {
                icon: Wrench,
                title: 'Basic tools only',
                text: 'Jobs chosen for a normal toolbox — no wiring, gas, or structural work.',
              },
              {
                icon: BookOpenCheck,
                title: 'Sourced, not guessed',
                text: 'Steps checked against manufacturer instructions and official guidance.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <Icon size={22} className="text-amber-400" aria-hidden />
                <h2 className="mt-3 text-base font-bold">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-12">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">Browse by category</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activeCategories().map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}/`}
              className="group rounded-2xl border border-line bg-card p-5 no-underline shadow-[0_1px_2px_rgba(28,36,48,0.05)] transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(28,36,48,0.25)]"
            >
              <h3 className="text-lg font-bold text-ink group-hover:text-brand-dark">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark">
                {guidesInCategory(c.slug).length} guides <ArrowRight size={15} aria-hidden />
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap pb-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink">All repair guides</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Ten guides to start: the jobs homeowners and renters ask about most, written in plain
          English with a last-reviewed date and sources on every page.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <GuideCard key={g.slug} guide={g} />
          ))}
        </div>
      </section>
    </>
  );
}
