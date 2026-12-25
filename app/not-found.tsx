import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, DoorOpen, Droplets, Home, Wrench } from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import GuideRow from '@/components/GuideRow';
import { guides } from '@/lib/guides';
import { toIndexItem } from '@/lib/index-items';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist on HomeRepairHow.',
};

const panels = [
  {
    icon: Droplets,
    label: 'Panel 01 — You',
    bubble: '“It’s just a small leak. How hard can it be?”',
    caption: 'Famous last words, right before opening a random link.',
  },
  {
    icon: DoorOpen,
    label: 'Panel 02 — The page',
    bubble: '*has left the house*',
    caption: 'Moved out. No forwarding address. Took the stud finder with it.',
  },
  {
    icon: Wrench,
    label: 'Panel 03 — The toolbox verdict',
    bubble: 'Duct tape applied. Page still missing.',
    caption: 'Some things even duct tape cannot fix. This URL is one of them.',
  },
];

export default function NotFound() {
  return (
    <div className="wrap py-10 sm:py-14">
      <div className="dotgrid panel overflow-hidden">
        <div className="p-6 text-center sm:p-10">
          <span className="stamp text-accentdark">Error 404 — job site closed</span>

          <div className="relative mx-auto mt-6 w-fit" aria-hidden>
            <p className="font-mono text-7xl font-bold tracking-tight text-ink tabular-nums sm:text-8xl">
              404
            </p>
            <span className="absolute top-1/2 left-1/2 h-7 w-[115%] -translate-x-1/2 -translate-y-1/2 -rotate-6 border-y border-dashed border-linestrong bg-accentsoft/90" />
            <span className="absolute top-1/2 left-1/2 flex h-7 w-[115%] -translate-x-1/2 -translate-y-1/2 -rotate-6 items-center justify-center font-mono text-[10px] font-bold tracking-[0.25em] text-accentdark uppercase">
              Duct tape applied
            </span>
          </div>

          <h1 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-semibold text-ink sm:text-5xl">
            Even duct tape can’t fix this page.
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-ink2">
            The page you asked for is not in the manual — it may have moved, or the link has a
            typo. No plumber required. Pick a real guide below instead.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/#guide-index" className="btn-primary">
              Search all {guides.length} guides <ArrowRight size={17} aria-hidden />
            </Link>
            <Link href="/" className="btn-ghost">
              <Home size={17} aria-hidden /> Back to the handbook
            </Link>
          </div>
        </div>

        <div className="grid gap-px border-t-[1.5px] border-ink bg-line sm:grid-cols-3">
          {panels.map(({ icon: Icon, label, bubble, caption }) => (
            <figure key={label} className="m-0 bg-card p-5 sm:p-6">
              <p className="spec text-accentdark">{label}</p>
              <span
                className="mt-4 flex h-14 w-14 items-center justify-center rounded-[6px] border-[1.5px] border-ink bg-accent"
                style={{ color: 'var(--on-accent)', boxShadow: 'var(--hard-shadow-sm)' }}
              >
                <Icon size={27} aria-hidden />
              </span>
              <blockquote className="relative mt-5 rounded-[6px] border-[1.5px] border-ink bg-paper px-4 py-3 font-display text-lg leading-snug font-semibold text-ink">
                {bubble}
              </blockquote>
              <figcaption className="mt-3 text-sm leading-relaxed text-muted">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <AdSlot unit="leaderboard" />

      <section className="mt-10" aria-label="Popular guides">
        <p className="spec text-accentdark">Pages that do exist</p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-ink">
          While you’re here, fix something real
        </h2>
        <div className="panel mt-5 divide-y divide-dashed divide-line overflow-hidden">
          {guides.slice(0, 5).map((g) => (
            <GuideRow key={g.slug} item={toIndexItem(g.slug)} />
          ))}
        </div>
      </section>

      <AdSlot unit="native" />
    </div>
  );
}
