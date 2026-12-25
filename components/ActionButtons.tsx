'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';

export function PrintButton({ className = '' }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={`btn-ghost no-print ${className}`}>
      <Printer size={17} aria-hidden /> Print checklist
    </button>
  );
}

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard blocked — fall back to a temporary textarea.
      const ta = document.createElement('textarea');
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2500);
  }

  return (
    <button type="button" onClick={copy} className="btn-ghost" aria-live="polite">
      {copied ? <Check size={17} className="text-green" aria-hidden /> : <Copy size={17} aria-hidden />}
      {copied ? 'Email copied' : 'Copy email'}
    </button>
  );
}
