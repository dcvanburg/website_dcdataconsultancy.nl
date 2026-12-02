import { hero } from "@/lib/site-content";

/** Hero visual: one example question and answer, as it would look in an AI chat. */
export default function ChatMockup() {
  const c = hero.chat;
  return (
    <figure className="relative rounded-2xl border border-white/10 bg-night-soft/80 p-5 md:p-6 shadow-2xl shadow-black/40">
      <figcaption className="eyebrow text-night-muted-ink mb-5">{c.label}</figcaption>
      <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-[15px] leading-relaxed text-brand-ink">
        {c.question}
      </p>
      <div className="mt-4 max-w-[92%] rounded-2xl rounded-bl-md border border-white/10 bg-night-elevated px-4 py-4 text-[14px] leading-relaxed text-night-soft-ink">
        <p className="mb-3">{c.answerIntro}</p>
        <table className="w-full mb-3 font-mono text-[13px]">
          <tbody>
            {c.rows.map((r) => (
              <tr key={r.label} className="border-t border-white/8">
                <td className="py-1.5 text-night-ink">{r.label}</td>
                <td className="py-1.5 text-right text-night-ink">{r.value}</td>
                <td className="py-1.5 pl-3 text-right text-night-muted-ink">{r.delta}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{c.answerOutro}</p>
      </div>
    </figure>
  );
}
