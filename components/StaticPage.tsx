import type { ReactNode } from 'react';

export default function StaticPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className="wrap py-10">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">{title}</h1>
        {intro ? <p className="mt-3 leading-relaxed text-muted">{intro}</p> : null}
        <div className="prose-body mt-8 leading-relaxed text-ink-2">{children}</div>
      </div>
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="text-xl font-extrabold tracking-tight text-ink">{children}</h2>;
}

export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-amber-100 px-1.5 py-0.5 font-mono text-[0.85em] font-semibold text-amber-900">
      {children}
    </span>
  );
}
