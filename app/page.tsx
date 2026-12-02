import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  X,
} from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProcessSection from "@/components/ProcessSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { FaqSchema } from "@/components/SchemaMarkup";
import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import FaqList from "@/components/ui/FaqList";
import QuestionList from "@/components/ui/QuestionList";
import CtaBanner from "@/components/ui/CtaBanner";
import { aiTools, productHome as p } from "@/lib/site-content";
import { AiLogo } from "@/components/platform/visuals";
import { platformPages } from "@/lib/platform-pages";
import { PlatformCards } from "@/components/platform/sections";

const nv = p.nowVsWith;
const hw = p.howItWorks;

function DiagramBox({ title, items, logos }: { title: string; items: readonly string[]; logos?: Record<string, string> }) {
  return (
    <div className="rounded-2xl border border-rule bg-surface p-6">
      <p className="font-display font-bold text-lg text-ink tracking-tight mb-5">{title}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i} className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface-2 px-3 py-1.5 text-sm text-ink-soft">
            {logos?.[i] ? <AiLogo name={i} logo={logos[i]} size="sm" /> : null}
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DiagramArrow({ label }: { label?: string }) {
  return (
    <div className="flex lg:flex-col items-center justify-center gap-2 py-1 text-brand" aria-hidden="true">
      {label ? <span className="font-mono text-xs font-semibold tracking-wider">{label}</span> : null}
      <ArrowDown className="w-5 h-5 lg:hidden" />
      <ArrowRight className="w-5 h-5 hidden lg:block" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <FaqSchema items={[...p.faq.items]} />
        <Hero />

        <SectionShell variant="white" eyebrow={nv.eyebrow} heading={nv.heading} intro={nv.intro}>
          <div className="grid lg:grid-cols-2 gap-6">
            <Reveal className="rounded-2xl border border-rule bg-canvas p-6 md:p-8">
              <p className="eyebrow text-ink-muted mb-5">{nv.now.label}</p>
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink/90 px-4 py-3 text-surface mb-5">
                {nv.question}
              </p>
              <ul className="space-y-3">
                {nv.now.answers.map((a) => (
                  <li key={a.who} className="max-w-[90%] rounded-2xl rounded-bl-md border border-rule bg-surface px-4 py-3">
                    <span className="block text-xs font-semibold text-ink-muted mb-1">{a.who}</span>
                    <span className="text-ink-soft">{a.text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-start gap-3 text-ink-soft leading-relaxed">
                <X className="w-5 h-5 text-ink-muted shrink-0 mt-0.5" aria-hidden="true" />
                {nv.now.note}
              </p>
            </Reveal>
            <Reveal delay={80} className="rounded-2xl border border-brand/30 bg-brand-soft/40 p-6 md:p-8">
              <p className="eyebrow eyebrow-brand mb-5">{nv.with.label}</p>
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-3 text-brand-ink mb-5">
                {nv.question}
              </p>
              <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-brand/20 bg-surface px-4 py-3">
                <p className="text-ink leading-relaxed mb-2">{nv.with.answer}</p>
                <p className="text-xs text-ink-muted">Bron: {nv.with.source}</p>
              </div>
              <p className="mt-6 flex items-start gap-3 text-ink-soft leading-relaxed">
                <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                {nv.with.note}
              </p>
            </Reveal>
          </div>
        </SectionShell>

        <SectionShell variant="canvas" eyebrow={hw.eyebrow} heading={hw.heading} intro={hw.intro}>
          <Reveal className="grid lg:grid-cols-[1fr_auto_1.2fr_auto_1fr] items-stretch gap-4 lg:gap-3">
            <DiagramBox title={hw.sources.title} items={hw.sources.items} />
            <DiagramArrow />
            <div className="rounded-2xl border border-brand/40 bg-surface p-6 shadow-lg shadow-brand/10">
              <p className="font-display font-bold text-lg text-ink tracking-tight">{hw.platform.title}</p>
              <p className="eyebrow eyebrow-brand mt-1 mb-5">{hw.platform.subtitle}</p>
              <ul className="space-y-2.5">
                {hw.platform.items.map((i) => (
                  <li key={i} className="flex items-center gap-3 text-ink-soft">
                    <Check className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <DiagramArrow label={hw.link} />
            <DiagramBox title={hw.ai.title} items={aiTools.map((t) => t.name)} logos={Object.fromEntries(aiTools.map((t) => [t.name, t.logo]))} />
          </Reveal>
          <Reveal className="mt-8">
            <Link href="/platform" className="group inline-flex items-center gap-2 font-display font-semibold text-ink hover:text-brand transition-colors">
              Meer over het dataplatform
              <ArrowRight className="w-4 h-4 text-brand group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </SectionShell>

        <SectionShell
          variant="white"
          eyebrow="Wat je ermee doet"
          heading="Wat je met het platform doet."
          intro="Een wisselende vraag stel je in de chat. Vooruitkijken doe je met een prognose. Een vast overzicht krijg je automatisch. Een eigen scherm bouw je op het platform. Alleen het fundament? Begin met het datawarehouse."
        >
          <PlatformCards pages={platformPages.filter((pg) => pg.slug)} />
        </SectionShell>

        <SectionShell
          variant="night"
          eyebrow={p.examples.eyebrow}
          heading={p.examples.heading}
          intro={p.examples.intro}
        >
          <QuestionList questions={p.examples.questions} tone="dark" />
          <Reveal className="mt-10">
            <Link
              href={p.examples.cta.href}
              className="group inline-flex items-center gap-2 font-display font-semibold text-night-ink hover:text-brand-bright transition-colors"
            >
              {p.examples.cta.label}
              <ArrowRight className="w-4 h-4 text-brand-bright group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </SectionShell>

        <SectionShell variant="white" eyebrow={p.case.eyebrow} heading={p.case.heading} intro={p.case.intro}>
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <ul className="lg:col-span-8 space-y-4">
              {p.case.points.map((point) => (
                <Reveal as="li" key={point} className="flex items-start gap-4 border-t border-rule pt-4">
                  <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-ink-soft leading-relaxed">{point}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal as="dl" className="lg:col-span-4 rounded-2xl border border-rule bg-surface-2 p-8 space-y-6">
              {p.case.stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-ink-muted">{s.label}</dt>
                  <dd className="font-display font-bold text-3xl text-ink">{s.value}</dd>
                </div>
              ))}
            </Reveal>
          </div>
        </SectionShell>

        <ProcessSection />

        <SectionShell variant="white" eyebrow={p.comparison.eyebrow} heading={p.comparison.heading}>
          <Reveal className="overflow-x-auto rounded-xl border border-rule">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="bg-surface-2">
                  <th scope="col" className="px-5 py-4"><span className="sr-only">Kenmerk</span></th>
                  {p.comparison.columns.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={`px-5 py-4 font-display font-semibold ${i === 2 ? "text-brand" : "text-ink"}`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.comparison.rows.map((r) => (
                  <tr key={r.label} className="border-t border-rule">
                    <th scope="row" className="px-5 py-4 font-medium text-ink">{r.label}</th>
                    {r.values.map((v, i) => (
                      <td
                        key={v + i}
                        className={`px-5 py-4 ${i === 2 ? "font-semibold text-ink bg-brand-soft/40" : "text-ink-soft"}`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </SectionShell>

        <ProjectsSection />

        <SectionShell variant="canvas" eyebrow={p.faq.eyebrow} heading={p.faq.heading}>
          <div className="max-w-4xl">
            <FaqList items={p.faq.items} />
          </div>
        </SectionShell>

        <CtaBanner content={p.cta} />

        <ContactSection />

        <section className="surface-white border-t border-rule py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="font-display font-bold text-xl text-ink tracking-tight mb-1">{p.freelance.heading}</h2>
              <p className="text-ink-soft leading-relaxed">{p.freelance.text}</p>
            </div>
            <Link
              href={p.freelance.cta.href}
              className="group inline-flex shrink-0 items-center gap-2 font-display font-semibold text-ink hover:text-brand transition-colors"
            >
              {p.freelance.cta.label}
              <ArrowRight className="w-4 h-4 text-brand group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
