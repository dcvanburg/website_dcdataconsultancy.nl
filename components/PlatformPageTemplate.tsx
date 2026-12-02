import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import SectionShell from "@/components/ui/SectionShell";
import FaqList from "@/components/ui/FaqList";
import CtaBanner from "@/components/ui/CtaBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";
import ChatMockup from "@/components/ui/ChatMockup";
import { BreadcrumbSchema, ServiceSchema, FaqSchema } from "@/components/SchemaMarkup";
import { productHome, siteConfig } from "@/lib/site-content";
import { platformPages, platformHref, type PlatformPage } from "@/lib/platform-pages";

export function platformMetadata(page: PlatformPage): Metadata {
  const url = `${siteConfig.url}${platformHref(page.slug)}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url, type: "website" },
  };
}

export default function PlatformPageTemplate({ page }: { page: PlatformPage }) {
  const href = platformHref(page.slug);
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Platform", href: "/platform" },
    ...(page.slug ? [{ name: page.navLabel, href }] : []),
  ];
  const others = platformPages.filter((p) => p.slug !== page.slug);

  return (
    <>
      <Header />
      <main>
        <ServiceSchema name={page.navLabel} description={page.metaDescription} url={`${siteConfig.url}${href}`} />
        <BreadcrumbSchema items={breadcrumbs.map((b) => ({ name: b.name, url: `${siteConfig.url}${b.href}` }))} />
        <FaqSchema items={[...page.faqs]} />

        <section className="relative isolate overflow-hidden bg-night-field text-night-ink">
          <div aria-hidden="true" className="absolute inset-0 text-night-ink grid-lines pointer-events-none" />
          <div aria-hidden="true" className="glow-brand absolute -top-24 -left-24 w-[36rem] h-[36rem] opacity-60 pointer-events-none" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px rule-glow pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-44 pb-20 md:pb-24">
            <Breadcrumbs items={breadcrumbs} tone="dark" />
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <Reveal as="p" className="eyebrow text-brand-bright mb-6">{page.hero.eyebrow}</Reveal>
                <Reveal
                  as="h1"
                  delay={60}
                  className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-night-ink leading-[1.02] tracking-tight text-balance mb-7"
                >
                  {page.hero.heading}
                </Reveal>
                <Reveal as="p" delay={120} className="text-lg md:text-xl text-night-soft-ink leading-relaxed max-w-2xl mb-9">
                  {page.hero.subheading}
                </Reveal>
                <Reveal delay={180} className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center justify-center gap-2 px-7 py-4 bg-brand text-brand-ink font-display font-semibold rounded-lg shadow-lg shadow-brand/30 hover:shadow-xl hover:shadow-brand/40 hover:-translate-y-0.5 transition-all"
                  >
                    Plan een intake
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/voorbeelden"
                    className="group inline-flex items-center justify-center gap-2 px-6 py-4 font-display font-semibold text-night-ink border border-white/15 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    Bekijk voorbeeldvragen
                    <ArrowRight className="w-4 h-4 text-brand-bright group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Reveal>
              </div>
              <Reveal delay={240} className="lg:col-span-5">
                <ChatMockup data={page.demo} />
              </Reveal>
            </div>
          </div>
        </section>

        <SectionShell variant="white" eyebrow="Probleem" heading={page.problems.heading}>
          <ul className="grid md:grid-cols-2 gap-x-12 gap-y-5 max-w-4xl">
            {page.problems.items.map((item) => (
              <Reveal as="li" key={item} className="flex items-start gap-4 border-t border-rule pt-5">
                <X className="w-5 h-5 text-ink-muted shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-ink-soft leading-relaxed">{item}</p>
              </Reveal>
            ))}
          </ul>
        </SectionShell>

        <SectionShell variant="canvas" eyebrow="Oplossing" heading={page.features.heading} intro={page.features.intro}>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {page.features.items.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 3) * 60} className="border-t border-rule pt-5">
                <h3 className="font-display font-semibold text-ink text-lg mb-2 tracking-tight">{f.title}</h3>
                <p className="text-ink-soft leading-relaxed">{f.text}</p>
              </Reveal>
            ))}
          </ul>
        </SectionShell>

        <SectionShell variant="white" eyebrow="Aanpak" heading={page.steps.heading}>
          <ol className="grid md:grid-cols-3 gap-10">
            {page.steps.items.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 80}>
                <div className="w-11 h-11 rounded-xl border border-rule bg-canvas flex items-center justify-center font-mono text-sm text-brand mb-5">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display font-bold text-xl text-ink mb-2 tracking-tight">{step.title}</h3>
                <p className="text-ink-soft leading-relaxed">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </SectionShell>

        <SectionShell
          variant="canvas"
          eyebrow="Platform"
          heading={page.slug ? "Meer op het platform." : "Wat je met het platform doet."}
        >
          <PlatformCards pages={others} />
        </SectionShell>

        <SectionShell variant="white" eyebrow="FAQ" heading="Veelgestelde vragen">
          <div className="max-w-3xl">
            <FaqList items={page.faqs} />
          </div>
        </SectionShell>

        <CtaBanner content={productHome.cta} />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export function PlatformCards({ pages }: { pages: readonly PlatformPage[] }) {
  return (
    <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {pages.map((p, i) => (
        <Reveal as="li" key={p.slug} delay={(i % 3) * 60} className="h-full">
          <Link href={platformHref(p.slug)} className="group flex flex-col h-full p-8 rounded-xl border border-rule bg-surface hover:border-brand/40 transition-colors">
            <h3 className="font-display font-bold text-xl text-ink mb-3 tracking-tight group-hover:text-brand transition-colors">
              {p.navLabel}
            </h3>
            <p className="text-ink-soft leading-relaxed mb-6 flex-1">{p.card}</p>
            <span className="inline-flex items-center gap-1.5 font-display font-semibold text-sm text-ink group-hover:text-brand transition-colors">
              Bekijk
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
