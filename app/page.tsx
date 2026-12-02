import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Coins,
  Database,
  MessagesSquare,
  Repeat,
  ShieldCheck,
  Timer,
  type LucideIcon,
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
import { productHome as p } from "@/lib/site-content";

const ICONS: Record<string, LucideIcon> = { Database, MessagesSquare, ShieldCheck, Repeat, Coins, Timer };

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <FaqSchema items={[...p.faq.items]} />
        <Hero />

        <SectionShell variant="white" eyebrow={p.problems.eyebrow} heading={p.problems.heading}>
          <ul className="grid md:grid-cols-2 gap-x-12 gap-y-5 max-w-5xl">
            {p.problems.items.map((item) => (
              <Reveal as="li" key={item} className="flex items-start gap-4 border-t border-rule pt-5">
                <AlertCircle className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-ink-soft leading-relaxed">{item}</p>
              </Reveal>
            ))}
          </ul>
        </SectionShell>

        <SectionShell variant="canvas" eyebrow={p.benefits.eyebrow} heading={p.benefits.heading}>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {p.benefits.items.map((b, i) => {
              const Icon = ICONS[b.icon];
              return (
                <Reveal as="li" key={b.title} delay={(i % 3) * 70} className="border-t border-rule pt-6">
                  <div className="w-11 h-11 rounded-xl border border-rule bg-surface flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-brand" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-ink mb-2 tracking-tight">{b.title}</h3>
                  <p className="text-ink-soft leading-relaxed">{b.description}</p>
                </Reveal>
              );
            })}
          </ul>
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
            <Reveal className="lg:col-span-4 rounded-2xl border border-rule bg-surface-2 aspect-[3/2] flex items-center justify-center p-8">
              <div className="relative w-full max-w-[220px] aspect-[2/1]">
                <Image src={p.case.logo} alt="DrWorker" fill className="object-contain" sizes="220px" />
              </div>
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
