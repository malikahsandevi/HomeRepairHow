import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ClipboardList, Mail, ShieldAlert, TriangleAlert } from 'lucide-react';
import { CopyEmailButton } from '@/components/ActionButtons';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'How to contact HomeRepairHow about a guide, a correction, or a safety concern.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <div className="wrap py-10 sm:py-12">
      <p className="spec text-accentdark">Write to the editor</p>
      <h1 className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
        Contact
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink2">
        Questions, corrections, and safety concerns about a guide are welcome. Email is the way to
        reach us — there are no accounts or comment forms on this site.
      </p>

      <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-2">
        <section className="panel flex flex-col p-6 sm:p-8" aria-label="Email">
          <span className="flex h-12 w-12 items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-accentsoft text-accentdark">
            <Mail size={22} aria-hidden />
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">Email us</h2>
          <p className="mt-2 leading-relaxed text-ink2">
            Send corrections, guide requests, or anything that looks wrong or unsafe in a guide.
            Safety-related corrections are read first.
          </p>
          <p className="mt-5 rounded-[6px] border border-dashed border-linestrong bg-paper px-4 py-3.5 font-mono text-[0.95rem] font-semibold break-all text-ink">
            {siteConfig.contactEmail}
          </p>
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <a
              href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent('HomeRepairHow — guide feedback')}`}
              className="btn-primary"
            >
              <Mail size={17} aria-hidden /> Write an email
            </a>
            <CopyEmailButton email={siteConfig.contactEmail} />
          </div>
        </section>

        <section className="panel-soft flex flex-col p-6 sm:p-8" aria-label="What to include">
          <span className="flex h-12 w-12 items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-greensoft text-green">
            <ClipboardList size={22} aria-hidden />
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            What to include
          </h2>
          <ul className="mt-3 space-y-2.5 leading-relaxed text-ink2">
            {[
              'The guide title or its link, so we open the right page.',
              'The step or sentence that looks wrong, unclear, or unsafe.',
              'Your product make and model, if the issue is model-specific.',
              'A manufacturer or official source, if you have one that disagrees with us.',
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden className="mt-[0.55rem] h-2 w-2 flex-none rotate-45 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-muted">
            <ShieldAlert size={16} className="mt-0.5 flex-none text-accentdark" aria-hidden />
            <span>
              {siteConfig.author.note} We can explain a guide, but we cannot diagnose your home
              or replace a licensed professional.
            </span>
          </p>
          <Link
            href="/editorial-policy/"
            className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-accentdark no-underline hover:underline hover:underline-offset-4"
          >
            How guides are checked <ArrowRight size={16} aria-hidden />
          </Link>
        </section>
      </div>

      <section
        className="mt-5 flex items-start gap-4 rounded-[6px] border-2 border-danger bg-dangersoft p-5 sm:p-6"
        aria-label="Emergencies"
      >
        <TriangleAlert size={24} className="mt-0.5 flex-none text-danger" aria-hidden />
        <div>
          <h2 className="font-display text-xl font-semibold text-danger">
            Emergencies are not handled by email
          </h2>
          <p className="mt-1.5 leading-relaxed text-ink2">
            If you smell gas, see sparks or fire, or have a burst pipe flooding your home, leave
            the area if needed and call your local emergency number (911 in the US) or a licensed
            professional right away. Do not wait for a reply from this site.
          </p>
        </div>
      </section>
    </div>
  );
}
