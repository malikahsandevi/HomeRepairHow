'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Link2, LoaderCircle, Printer, Share2 } from 'lucide-react';

export function PrintButton({ className = '' }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={`btn-ghost no-print ${className}`}>
      <Printer size={17} aria-hidden /> Print checklist
    </button>
  );
}

/** Share / copy-link button for guide articles. */
export function CopyLinkButton({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function share() {
    if (busy) return;
    setBusy(true);
    try {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch {
        // User dismissed the share sheet — fall through to copy.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2500);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button type="button" onClick={share} disabled={busy} aria-busy={busy} className={`btn-ghost ${className}`} aria-live="polite">
      {busy ? (
        <LoaderCircle size={17} className="btn-spinner" aria-hidden />
      ) : copied ? (
        <Check size={17} className="text-green" aria-hidden />
      ) : (
        <Share2 size={17} aria-hidden />
      )}
      {copied ? 'Link copied' : 'Share this guide'}
      {!copied && !busy && <Link2 size={15} className="text-muted" aria-hidden />}
    </button>
  );
}
