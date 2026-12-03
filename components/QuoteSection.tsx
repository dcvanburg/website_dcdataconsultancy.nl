import { quote } from "@/lib/site-content";
import Reveal from "@/components/ui/Reveal";

export default function QuoteSection() {
  return (
    <section className="py-28 md:py-40 surface-canvas">
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal
          as="span"
          className="block font-display text-7xl leading-none text-brand/40 select-none mb-4"
        >
          &ldquo;
        </Reveal>
        <Reveal
          as="blockquote"
          delay={80}
          className="font-display font-bold text-3xl md:text-4xl lg:text-[2.9rem] text-ink leading-[1.18] tracking-tight text-balance"
        >
          {quote.text}
        </Reveal>
      </div>
    </section>
  );
}
