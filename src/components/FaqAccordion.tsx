"use client";

import { useState } from "react";
import type { Faq } from "@/data/faq";
import { Icon } from "@/components/Icon";
import { SourceMeta } from "@/components/FactList";

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink-line border-y border-ink-line">
      {items.map((f, i) => {
        const expanded = open === i;
        return (
          <div key={f.question}>
            <h3>
              <button
                onClick={() => setOpen(expanded ? null : i)}
                aria-expanded={expanded}
                className="group flex w-full items-start justify-between gap-4 py-5 text-left"
              >
                <span className="flex gap-3">
                  <span className="mt-0.5 font-latin text-sm text-lacquer/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-display text-[1.0625rem] font-bold transition-colors ${
                      expanded ? "text-lacquer" : "text-ink group-hover:text-lacquer"
                    }`}
                  >
                    {f.question}
                  </span>
                </span>
                <span
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color] duration-300 ease-out ${
                    expanded
                      ? "border-lacquer bg-lacquer text-paper-card"
                      : "border-ink/30 text-ink-soft group-hover:border-ink/60 group-hover:text-ink"
                  }`}
                >
                  <Icon
                    name="plus"
                    width={13}
                    height={13}
                    className={`transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] ${
                      expanded ? "rotate-[135deg]" : "rotate-0"
                    }`}
                  />
                </span>
              </button>
            </h3>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-6 pl-[2.1rem] pr-8">
                  <p className="text-[0.9375rem] leading-[1.85] text-ink-soft">{f.answer}</p>
                  {f.detail && (
                    <p className="mt-3 border-l-2 border-lacquer/40 bg-paper-deep/50 px-4 py-2.5 text-[0.8125rem] leading-relaxed text-ink-soft">
                      {f.detail}
                    </p>
                  )}
                  {f.sourceId && <SourceMeta sourceId={f.sourceId} />}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
