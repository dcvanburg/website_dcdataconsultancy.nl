import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import SectionShell from "@/components/ui/SectionShell";
import FaqList from "@/components/ui/FaqList";
import CtaBanner from "@/components/ui/CtaBanner";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";
import { BreadcrumbSchema, ServiceSchema, FaqSchema } from "@/components/SchemaMarkup";
import { productHome, siteConfig } from "@/lib/site-content";
import { platformPages, platformHref, type PlatformPage } from "@/lib/platform-pages";

// Building blocks for the platform pages. Each page composes its own order and extras.

type Variant = "white" | "canvas" | "night";

export function platformMetadata(page: PlatformPage): Metadata {
  const url = `${siteConfig.url}${platformHref(page.slug)}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url, type: "website" },
  };
}

const crumbs = (page: PlatformPage) => [
  { name: "Home", href: "/" },
  { name: "Platform", href: "/platform" },
  ...(page.slug ? [{ name: page.navLabel, href: platformHref(page.slug) }] : []),
];

/** Header, schema, closing CTA, contact and footer around a page's own sections. */
export function PlatformShell({ page, children }: { page: PlatformPage; children: ReactNode }) {
  return (
    <>
      <Header />
      <main>
        <ServiceSchema name={page.navLabel} description={page.metaDescription} url={`${siteConfig.url}${platformHref(page.slug)}`} />
        <BreadcrumbSchema items={crumbs(page).map((b) => ({ name: b.name, url: `${siteConfig.url}${b.href}` }))} />
        <FaqSchema items={[...page.faqs]} />
        {children}
        <CtaBanner content={productHome.cta} />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

function HeroButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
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
    </div>
  );
}

/** Dark hero. "split": text left, visual right. "stacked": text on top, wide visual below. */
export function PlatformHero({
  page,
  visual,
  layout = "split",
}: {
  page: PlatformPage;
  visual: ReactNode;
  layout?: "split" | "stacked";
}) {
  const text = (
    <>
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
      <Reveal delay={180}>
        <HeroButtons />
      </Reveal>
    </>
  );
  return (
    <section className="relative isolate overflow-hidden bg-night-field text-night-ink">
      <div aria-hidden="true" className="absolute inset-0 text-night-ink grid-lines pointer-events-none" />
      <div aria-hidden="true" className="glow-brand absolute -top-24 -left-24 w-[36rem] h-[36rem] opacity-60 pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px rule-glow pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-44 pb-20 md:pb-24">
        <Breadcrumbs items={crumbs(page)} tone="dark" />
        {layout === "split" ? (
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">{text}</div>
            <Reveal delay={240} className="lg:col-span-5">{visual}</Reveal>
          </div>
        ) : (
          <>
            <div className="max-w-4xl">{text}</div>
            <Reveal delay={240} className="mt-16">{visual}</Reveal>
          </>
        )}
      </div>
    </section>
  );
}

/** Pain points. "list": lines with a cross. "cards": quoted cards. */
export function ProblemsSection({
  page,
  variant = "white",
  style = "list",
}: {
  page: PlatformPage;
  variant?: Variant;
  style?: "list" | "cards";
}) {
  return (
    <SectionShell variant={variant} eyebrow="Probleem" heading={page.problems.heading}>
      {style === "list" ? (
        <ul className="grid md:grid-cols-2 gap-x-12 gap-y-5 max-w-4xl">
          {page.problems.items.map((item) => (
            <Reveal as="li" key={item} className="flex items-start gap-4 border-t border-rule pt-5">
              <X className="w-5 h-5 text-ink-muted shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-ink-soft leading-relaxed">{item}</p>
            </Reveal>
          ))}
        </ul>
      ) : (
        <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {page.problems.items.map((item, i) => (
            <Reveal as="li" key={item} delay={i * 60} className="rounded-xl border border-rule bg-surface p-6">
              <p className="font-display text-3xl text-brand leading-none mb-3" aria-hidden="true">“</p>
              <p className="text-ink leading-relaxed">{item}</p>
            </Reveal>
          ))}
        </ul>
      )}
    </SectionShell>
  );
}

/** What you get. "grid": three columns. "numbered": two columns with large numbers. */
export function FeaturesSection({
  page,
  variant = "canvas",
  style = "grid",
}: {
  page: PlatformPage;
  variant?: Variant;
  style?: "grid" | "numbered";
}) {
  const dark = variant === "night";
  return (
    <SectionShell variant={variant} eyebrow="Oplossing" heading={page.features.heading} intro={page.features.intro}>
      <ul className={style === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10" : "grid md:grid-cols-2 gap-x-14 gap-y-10 max-w-5xl"}>
        {page.features.items.map((f, i) => (
          <Reveal as="li" key={f.title} delay={(i % 3) * 60} className={`border-t pt-5 ${dark ? "border-white/10" : "border-rule"} ${style === "numbered" ? "flex gap-5" : ""}`}>
            {style === "numbered" && (
              <span className={`font-mono text-sm shrink-0 ${dark ? "text-brand-bright" : "text-brand"}`}>{String(i + 1).padStart(2, "0")}</span>
            )}
            <div>
              <h3 className={`font-display font-semibold text-lg mb-2 tracking-tight ${dark ? "text-night-ink" : "text-ink"}`}>{f.title}</h3>
              <p className={`leading-relaxed ${dark ? "text-night-soft-ink" : "text-ink-soft"}`}>{f.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </SectionShell>
  );
}

/** Steps; with `aside`, steps sit in a column next to a visual. */
export function StepsSection({ page, variant = "white", aside }: { page: PlatformPage; variant?: Variant; aside?: ReactNode }) {
  const steps = (
    <ol className={aside ? "space-y-8" : "grid md:grid-cols-3 gap-10"}>
      {page.steps.items.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 80} className={aside ? "flex gap-5" : ""}>
          <div className={`w-11 h-11 shrink-0 rounded-xl border border-rule bg-canvas flex items-center justify-center font-mono text-sm text-brand ${aside ? "" : "mb-5"}`}>
            {String(i + 1).padStart(2, "0")}
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-ink mb-2 tracking-tight">{step.title}</h3>
            <p className="text-ink-soft leading-relaxed">{step.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
  return (
    <SectionShell variant={variant} eyebrow="Aanpak" heading={page.steps.heading}>
      {aside ? (
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {steps}
          <Reveal delay={120}>{aside}</Reveal>
        </div>
      ) : (
        steps
      )}
    </SectionShell>
  );
}

export function FaqSection({ page, variant = "white" }: { page: PlatformPage; variant?: Variant }) {
  return (
    <SectionShell variant={variant} eyebrow="FAQ" heading="Veelgestelde vragen">
      <div className="max-w-3xl">
        <FaqList items={page.faqs} />
      </div>
    </SectionShell>
  );
}

export function MoreOnPlatform({ page, variant = "canvas" }: { page: PlatformPage; variant?: Variant }) {
  return (
    <SectionShell variant={variant} eyebrow="Platform" heading={page.slug ? "Meer op het platform." : "Wat je met het platform doet."}>
      <PlatformCards pages={platformPages.filter((p) => p.slug !== page.slug)} />
    </SectionShell>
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

/** Two columns side by side: a "without" list and a "with" list. */
export function CompareColumns({
  without,
  with: withList,
}: {
  without: { title: string; items: readonly string[] };
  with: { title: string; items: readonly string[] };
}) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Reveal className="rounded-2xl border border-rule bg-canvas p-7">
        <p className="font-display font-bold text-lg text-ink mb-5">{without.title}</p>
        <ul className="space-y-3.5">
          {without.items.map((i) => (
            <li key={i} className="flex items-start gap-3 text-ink-soft">
              <X className="w-5 h-5 text-ink-muted shrink-0 mt-0.5" aria-hidden="true" />
              {i}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={80} className="rounded-2xl border border-brand/30 bg-brand-soft/40 p-7">
        <p className="font-display font-bold text-lg text-ink mb-5">{withList.title}</p>
        <ul className="space-y-3.5">
          {withList.items.map((i) => (
            <li key={i} className="flex items-start gap-3 text-ink">
              <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
              {i}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
