import { BookOpenCheck, Lightbulb } from 'lucide-react';

/**
 * The two content types must never look alike:
 * - Guide = deep-green square handbook stamp, book icon.
 * - Repair Tip (blog) = safety-orange rounded pill, lightbulb icon.
 */
export function GuideBadge({ label = 'Step-by-step guide' }: { label?: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-[4px] border-[1.5px] border-ink px-2.5 py-1 font-mono text-[0.65rem] font-bold tracking-[0.12em] uppercase"
      style={{ background: 'var(--green-panel)', color: 'var(--on-green)' }}
    >
      <BookOpenCheck size={13} aria-hidden /> {label}
    </span>
  );
}

export function TipBadge({ label = 'Repair tip · Blog' }: { label?: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink bg-accent px-2.5 py-1 font-mono text-[0.65rem] font-bold tracking-[0.12em] uppercase"
      style={{ color: 'var(--on-accent)' }}
    >
      <Lightbulb size={13} aria-hidden /> {label}
    </span>
  );
}
