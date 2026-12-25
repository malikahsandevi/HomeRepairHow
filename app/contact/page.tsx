import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpenCheck, ShieldAlert, TriangleAlert, Wrench } from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import { guides } from '@/lib/guides';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'HomeRepairHow publishes step-by-step guides only and does not offer personal repair advice or support.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <div className="wrap py-10 sm:py-12">
      <p className="spec text-accentdark">Guides only — no support inbox</p>
      <h1 className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
        We don’t offer personal repair advice
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink2">
        HomeRepairHow is a handbook of step-by-step guides, not a repair service and not a
        help desk. The information here is compiled from manufacturer instructions and official
        guidance. There is no contact email on this site, and nobody here can help with your
        specific home, diagnose a problem, do the repair for you, or reply to repair
        questions.
      </p>

      <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-2">
        <section className="panel flex flex-col p-6 sm:p-8" aria-label="Use the guides">
          <span className="flex h-12 w-12 items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-accentsoft text-accentdark">
            <BookOpenCheck size={22} aria-hidden />
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            Start with the guide index
          </h2>
          <p className="mt-2 leading-relaxed text-ink2">
            Every guide starts with safety warnings, lists the tools you need, walks through the
            steps in order, and says plainly when to stop and call a licensed professional.
            Sources from manufacturers and official guidance are linked on each guide.
          </p>
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <Link href="/#guide-index" className="btn-primary">
              Search all {guides.length} guides <ArrowRight size={17} aria-hidden />
            </Link>
            <Link href="/editorial-policy/" className="btn-ghost">
              How guides are checked
            </Link>
          </div>
        </section>

        <section className="panel-soft flex flex-col p-6 sm:p-8" aria-label="Who runs this site">
          <span className="flex h-12 w-12 items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-greensoft text-green">
            <Wrench size={22} aria-hidden />
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            Who runs this site
          </h2>
          <p className="mt-2 leading-relaxed text-ink2">
            {siteConfig.author.note} The guides are researched and written from manufacturer
            instructions and official sources — they are general information, not advice about
            your specific home, and they cannot replace a licensed tradesperson who can see the
            job in person.
          </p>
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-muted">
            <ShieldAlert size={16} className="mt-0.5 flex-none text-accentdark" aria-hidden />
            <span>
              If a guide does not match what you see at home, stop. Check your product manual,
              and hire a licensed professional for anything involving the electrical panel, gas
              lines, or structural work.
            </span>
          </p>
          <Link
            href="/about/"
            className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-accentdark no-underline hover:underline hover:underline-offset-4"
          >
            About HomeRepairHow <ArrowRight size={16} aria-hidden />
          </Link>
        </section>
      </div>

      <AdSlot unit="box" />

      <section
        className="mt-5 flex items-start gap-4 rounded-[6px] border-2 border-danger bg-dangersoft p-5 sm:p-6"
        aria-label="Emergencies"
      >
        <TriangleAlert size={24} className="mt-0.5 flex-none text-danger" aria-hidden />
        <div>
          <h2 className="font-display text-xl font-semibold text-danger">
            Emergencies need a professional, not a website
          </h2>
          <p className="mt-1.5 leading-relaxed text-ink2">
            If you smell gas, see sparks or fire, or have a burst pipe flooding your home, leave
            the area if needed and call your local emergency number (911 in the US) or a licensed
            professional right away.
          </p>
        </div>
      </section>
    </div>
  );
}
