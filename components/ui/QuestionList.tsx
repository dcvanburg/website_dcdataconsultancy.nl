import { MessageSquare } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

/** Example questions as chat-style cards. `tone` picks light or dark surfaces. */
export default function QuestionList({
  questions,
  tone = "light",
}: {
  questions: readonly string[];
  tone?: "light" | "dark";
}) {
  const card =
    tone === "dark"
      ? "border-white/10 bg-night-elevated text-night-ink"
      : "border-rule bg-surface text-ink";
  const icon = tone === "dark" ? "text-brand-bright" : "text-brand";
  return (
    <ul className="grid md:grid-cols-2 gap-4">
      {questions.map((q, i) => (
        <Reveal as="li" key={q} delay={(i % 4) * 60} className={`flex items-start gap-4 rounded-xl border px-5 py-4 ${card}`}>
          <MessageSquare className={`w-5 h-5 shrink-0 mt-0.5 ${icon}`} aria-hidden="true" />
          <span className="leading-relaxed">{q}</span>
        </Reveal>
      ))}
    </ul>
  );
}
