'use client';

import { useState } from 'react';
import {
  BatteryCharging,
  Cable,
  Check,
  CircleDot,
  Drill,
  Droplets,
  Flashlight,
  FlaskConical,
  Hand,
  Layers,
  PaintBucket,
  Paintbrush,
  Pencil,
  Plug,
  RotateCcw,
  Ruler,
  Scissors,
  Screwdriver,
  Slice,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

/** Pick a small visual marker for a tool/material line. */
function toolIcon(tool: string): LucideIcon {
  const t = tool.toLowerCase();
  if (/plunger/.test(t)) return CircleDot;
  if (/auger|snake|cable/.test(t)) return Cable;
  if (/screwdriver/.test(t)) return Screwdriver;
  if (/drill/.test(t)) return Drill;
  if (/wrench|pliers/.test(t)) return Wrench;
  if (/bucket|pail/.test(t)) return PaintBucket;
  if (/flashlight|torch|lamp/.test(t)) return Flashlight;
  if (/glove|hand/.test(t)) return Hand;
  if (/battery|batteries/.test(t)) return BatteryCharging;
  if (/plug|outlet|gfci|tester|voltage/.test(t)) return Plug;
  if (/knife|blade|razor|scraper/.test(t)) return Slice;
  if (/scissors|cut/.test(t)) return Scissors;
  if (/brush|paint|primer/.test(t)) return Paintbrush;
  if (/tape|caulk|sealant|compound|spackle|adhesive/.test(t)) return Layers;
  if (/vinegar|baking|chemical|cleaner|lubricant|oil|wd-40|silicone/.test(t)) return FlaskConical;
  if (/water|towel|rag|sponge|cloth/.test(t)) return Droplets;
  if (/pencil|marker/.test(t)) return Pencil;
  if (/level|ruler|measure|tape measure/.test(t)) return Ruler;
  return Wrench;
}

/**
 * Interactive tools checklist: tap each item as you gather it.
 * Custom checkbox buttons (no browser-default controls) with a
 * live progress count. Prints as a tick-box list.
 */
export default function ToolsChecklist({ tools }: { tools: string[] }) {
  const [checked, setChecked] = useState<boolean[]>(() => tools.map(() => false));
  const done = checked.filter(Boolean).length;

  function toggle(i: number) {
    setChecked((prev) => prev.map((v, j) => (j === i ? !v : v)));
  }

  return (
    <div>
      <div className="no-print flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="spec text-muted" aria-live="polite">
          {done} of {tools.length} gathered
          {done === tools.length ? ' — you are ready to start' : ''}
        </p>
        {done > 0 && (
          <button
            type="button"
            onClick={() => setChecked(tools.map(() => false))}
            className="no-print inline-flex items-center gap-1.5 rounded-[5px] border border-linestrong bg-card px-2.5 py-1.5 text-xs font-semibold text-ink2 transition-colors hover:border-ink hover:bg-accentsoft hover:text-accentdark"
          >
            <RotateCcw size={13} aria-hidden /> Reset list
          </button>
        )}
      </div>
      <div
        className="no-print mt-3 h-2 overflow-hidden rounded-full border border-linestrong bg-paper2"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={tools.length}
        aria-valuenow={done}
        aria-label="Tools gathered"
      >
        <div
          className="h-full bg-accent transition-[width] duration-300 ease-out"
          style={{ width: `${tools.length ? (done / tools.length) * 100 : 0}%` }}
        />
      </div>
      <ul className="tools-grid mt-4 sm:columns-2 sm:gap-2.5">
        {tools.map((tool, i) => {
          const isChecked = checked[i];
          const ToolIcon = toolIcon(tool);
          return (
            <li key={tool} className="mb-2.5 break-inside-avoid">
              <button
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggle(i)}
                className={`flex w-full items-start gap-3 rounded-[6px] border px-3.5 py-3 text-left text-sm leading-snug transition-colors ${
                  isChecked
                    ? 'border-green bg-greensoft text-ink2'
                    : 'border-line bg-card text-ink2 hover:border-linestrong hover:bg-accentsoft'
                }`}
              >
                <span
                  aria-hidden
                  className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-[4px] border-[1.5px] ${
                    isChecked ? 'border-green bg-green text-white' : 'border-linestrong bg-paper'
                  }`}
                >
                  {isChecked && <Check size={14} strokeWidth={3} />}
                </span>
                <span
                  aria-hidden
                  className="flex h-8 w-8 flex-none items-center justify-center rounded-[4px] border border-linestrong bg-paper2 text-green"
                >
                  <ToolIcon size={16} />
                </span>
                <span className={`pt-1 ${isChecked ? 'line-through opacity-70' : ''}`}>{tool}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
