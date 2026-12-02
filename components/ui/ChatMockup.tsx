"use client";

import { useState } from "react";
import { hero, type ChatData } from "@/lib/site-content";

/** Hero visual: clickable example questions with the answer as it would look in an AI chat. */
export default function ChatMockup({ data = hero.chat }: { data?: ChatData }) {
  const c = data;
  const [active, setActive] = useState(0);
  const ex = c.examples[active];

  return (
    <figure className="relative rounded-2xl border border-white/10 bg-night-soft/80 p-5 md:p-6 shadow-2xl shadow-black/40">
      <figcaption className="flex items-center justify-between gap-3 mb-4">
        <span className="eyebrow text-night-muted-ink">{c.label}</span>
        <span className="text-xs text-night-muted-ink">{c.hint}</span>
      </figcaption>

      <div className="flex flex-wrap gap-2 mb-5">
        {c.examples.map((e, i) => (
          <button
            key={e.short}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              i === active
                ? "border-brand-bright bg-brand-bright/15 text-night-ink"
                : "border-white/10 text-night-soft-ink hover:border-white/25 hover:text-night-ink"
            }`}
          >
            {e.short}
          </button>
        ))}
      </div>

      <div aria-live="polite" key={active} className="animate-[fadeIn_250ms_ease-out]">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-[15px] leading-relaxed text-brand-ink">
          {ex.question}
        </p>
        <div className="mt-4 max-w-[92%] rounded-2xl rounded-bl-md border border-white/10 bg-night-elevated px-4 py-4 text-[14px] leading-relaxed text-night-soft-ink">
          <table className="w-full mb-3 font-mono text-[13px]">
            <tbody>
              {ex.rows.map((r) => (
                <tr key={r.label} className="border-t border-white/8 first:border-t-0">
                  <td className="py-1.5 pr-2 text-night-ink">{r.label}</td>
                  <td className="py-1.5 text-right text-night-ink whitespace-nowrap">{r.value}</td>
                  <td className="py-1.5 pl-3 text-right text-night-muted-ink whitespace-nowrap">{r.delta}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mb-3">{ex.conclusion}</p>
          <p className="text-xs text-night-muted-ink">Bron: {ex.source}</p>
        </div>
      </div>
    </figure>
  );
}
