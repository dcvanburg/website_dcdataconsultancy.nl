import Link from "next/link";
import {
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
import { footerNav, productHome as p } from "@/lib/site-content";
import { platformPages } from "@/lib/platform-pages";
import { PlatformCards } from "@/components/platform/sections";

const nv = p.nowVsWith;

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <FaqSchema items={[...p.faq.items]} />
        <Hero />

        <SectionShell
          variant="canvas"
          eyebrow="Wat je ermee doet"
          heading="Wat je met het platform doet."
          intro="Een wisselende vraag stel je in de chat. Vooruitkijken doe je met een prognose. Een vast overzicht krijg je automatisch. Een eigen scherm bouw je op het platform. Alleen het fundament? Begin met het datawarehouse."
        >
          <PlatformCards pages={platformPages.filter((pg) => pg.slug && !pg.hideCard)} />
        </SectionShell>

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

        <ProjectsSection />

        <SectionShell variant="canvas" eyebrow={p.freelance.eyebrow} heading={p.freelance.heading} intro={p.freelance.text}>
          <Reveal className="flex flex-wrap items-center gap-3">
            {footerNav.freelance.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="rounded-full border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink-soft hover:border-brand hover:text-ink transition-colors"
              >
                {r.label}
              </Link>
            ))}
            <Link
              href={p.freelance.cta.href}
              className="group ml-1 inline-flex items-center gap-2 font-display font-semibold text-ink hover:text-brand transition-colors"
            >
              {p.freelance.cta.label}
              <ArrowRight className="w-4 h-4 text-brand group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </SectionShell>

        <SectionShell variant="white" eyebrow={p.faq.eyebrow} heading={p.faq.heading}>
          <div className="max-w-4xl">
            <FaqList items={p.faq.items} />
          </div>
        </SectionShell>

        <CtaBanner content={p.cta} />

        <ContactSection />

      </main>
      <Footer />
    </>
  );
}
