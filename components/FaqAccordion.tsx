'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { GuideFaq } from '@/lib/guides';

/** Custom FAQ accordion — one open at a time, smooth height,
 *  fully keyboard accessible. No native <details>. */
export default function FaqAccordion({ faqs, idPrefix }: { faqs: GuideFaq[]; idPrefix: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="panel-soft divide-y divide-dashed divide-line overflow-hidden">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        const buttonId = `${idPrefix}-faq-btn-${i}`;
        const panelId = `${idPrefix}-faq-panel-${i}`;
        return (
          <div key={faq.question}>
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-[1.05rem] font-semibold transition-colors hover:bg-accentsoft hover:text-accentdark ${
                  isOpen ? 'bg-accentsoft text-accentdark' : 'text-ink'
                }`}
              >
                <span>{faq.question}</span>
                <span
                  className={`flex h-8 w-8 flex-none items-center justify-center rounded-full border-[1.5px] ${
                    isOpen ? 'border-accentdark bg-card' : 'border-linestrong bg-paper'
                  }`}
                >
                  <ChevronDown size={17} className={`acc-chevron ${isOpen ? 'open' : ''}`} aria-hidden />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`acc-panel ${isOpen ? 'open' : ''}`}
            >
              <div className="acc-inner">
                <p className="px-5 pt-1 pb-5 leading-relaxed text-ink2">{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
