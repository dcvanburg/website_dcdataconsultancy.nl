"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Check } from "lucide-react";
import { hero, type ChatData } from "@/lib/site-content";

type Phase = "type" | "ask" | "think" | "rows" | "text" | "done";

/* eslint-disable @next/next/no-img-element -- tiny static logo */
const ClaudeMark = ({ className = "" }: { className?: string }) => (
  <img src="/logos/ai/claude.svg" alt="" className={`w-5 h-5 shrink-0 ${className}`} />
);
/* eslint-enable @next/next/no-img-element */

/** Hero visual: an example conversation styled like a Claude chat. Clicking a question replays it. Figures are fictitious. */
export default function ChatMockup({ data = hero.chat }: { data?: ChatData }) {
  const c = data;
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<Phase>("done");
  const [rows, setRows] = useState(0);
  const [chars, setChars] = useState(0);
  const [typed, setTyped] = useState(0);
  const ex = c.examples[active];

  function ask(i: number) {
    setActive(i);
    setRows(0);
    setChars(0);
    setTyped(0);
    setPhase(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "done" : "type");
  }

  // Timeline: question typed in the composer → sent → tool call → rows one by one → conclusion streams in.
  useEffect(() => {
    if (phase === "done") return;
    let next: () => void;
    let ms: number;
    if (phase === "type")
      [next, ms] = typed < ex.question.length ? [() => setTyped((n) => n + 2), 22] : [() => setPhase("ask"), 250];
    else if (phase === "ask") [next, ms] = [() => setPhase("think"), 450];
    else if (phase === "think") [next, ms] = [() => setPhase("rows"), 1200];
    else if (phase === "rows")
      [next, ms] = rows < ex.rows.length ? [() => setRows((r) => r + 1), 170] : [() => setPhase("text"), 150];
    else [next, ms] = chars < ex.conclusion.length ? [() => setChars((n) => n + 3), 18] : [() => setPhase("done"), 0];
    const t = setTimeout(next, ms);
    return () => clearTimeout(t);
  }, [phase, rows, chars, typed, ex]);

  const done = phase === "done";
  const answering = phase !== "ask" && phase !== "type";
  const visibleRows = done ? ex.rows.length : phase === "rows" || phase === "text" ? rows : 0;
  const text = done ? ex.conclusion : phase === "text" ? ex.conclusion.slice(0, chars) : "";

  return (
    <figure className="relative rounded-2xl overflow-hidden bg-[#FAF9F5] text-[#3D3929] border border-[#DEDCD1] ring-[6px] ring-white/10 shadow-2xl shadow-black/40">
      <figcaption className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#E8E6DC]">
        <span className="flex items-center gap-2 text-sm font-medium">
          <ClaudeMark />
          Claude
        </span>
        <span className="text-[11px] uppercase tracking-[0.14em] text-[#8A887F]">{c.label}</span>
      </figcaption>

      <div key={active} className="px-4 md:px-5 pt-5 pb-2 min-h-[23rem]" aria-live="polite" aria-busy={!done}>
        {phase === "type" ? null : <p className="ml-auto w-fit max-w-[85%] rounded-xl bg-[#F0EEE6] px-4 py-2.5 text-[15px] leading-relaxed animate-[popIn_350ms_cubic-bezier(.2,.9,.3,1.2)]">
          {ex.question}
        </p>}

        {answering ? (
          <div className="mt-5 flex gap-3 animate-[fadeIn_250ms_ease-out]">
            <ClaudeMark className={`mt-0.5 ${phase === "think" ? "animate-[spin_1.6s_linear_infinite]" : ""}`} />
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#E8E6DC] bg-white px-2.5 py-1 text-xs text-[#73726C] mb-3">
                {phase === "think" ? (
                  <span className="w-3 h-3 rounded-full border-2 border-[#D97757] border-t-transparent animate-spin" aria-hidden="true" />
                ) : (
                  <Check className="w-3.5 h-3.5 text-[#D97757]" aria-hidden="true" />
                )}
                {phase === "think" ? "Je dataplatform bevragen…" : "Dataplatform bevraagd"}
              </span>

              {visibleRows > 0 ? (
                <table className="w-full mb-3 text-[13px] tabular-nums">
                  <tbody>
                    {ex.rows.slice(0, visibleRows).map((r) => (
                      <tr key={r.label} className="border-t border-[#E8E6DC] first:border-t-0 animate-[fadeIn_200ms_ease-out]">
                        <td className="py-1.5 pr-2">{r.label}</td>
                        <td className="py-1.5 text-right font-medium whitespace-nowrap">{r.value}</td>
                        <td className="py-1.5 pl-3 text-right text-[#8A887F] whitespace-nowrap">{r.delta}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}

              {text ? (
                <p className="font-serif text-[15px] leading-relaxed mb-2">
                  {text}
                  {!done ? <span className="inline-block w-1.5 h-4 ml-0.5 align-[-2px] bg-[#D97757] animate-pulse" aria-hidden="true" /> : null}
                </p>
              ) : null}
              {done ? <p className="text-xs text-[#8A887F]">Bron: {ex.source}</p> : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className="px-3 pb-3 md:px-4 md:pb-4">
        <div className="rounded-2xl border border-[#E8E6DC] bg-white p-3 shadow-sm">
          <div className="flex items-start gap-3">
            <p className="flex-1 min-h-[2.5rem] text-sm leading-relaxed" aria-hidden="true">
              {phase === "type" ? (
                <>
                  {ex.question.slice(0, typed)}
                  <span className="inline-block w-px h-4 ml-px align-[-3px] bg-[#3D3929] animate-pulse" />
                </>
              ) : (
                <span className="text-[#A3A199]">Stel een vraag aan je data, of kies een voorbeeld:</span>
              )}
            </p>
            <span
              className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center transition-colors ${phase === "type" ? "bg-[#D97757]" : "bg-[#D97757]/40"}`}
              aria-hidden="true"
            >
              <ArrowUp className="w-4 h-4 text-white" />
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={c.hint}>
            {c.examples.map((e, i) => (
              <button
                key={e.short}
                type="button"
                onClick={() => ask(i)}
                aria-pressed={i === active}
                className={`rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                  i === active
                    ? "border-[#D97757] bg-[#D97757]/10 text-[#3D3929]"
                    : "border-[#E8E6DC] bg-[#FAF9F5] text-[#5E5D59] hover:border-[#C9C6B8] hover:text-[#3D3929]"
                }`}
              >
                {e.short}
              </button>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
