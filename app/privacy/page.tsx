import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionShell from "@/components/ui/SectionShell";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { BreadcrumbSchema } from "@/components/SchemaMarkup";
import { siteConfig } from "@/lib/site-content";
import { privacyStatement as ps, type PrivacyBlock } from "@/lib/privacy-statement";

const url = `${siteConfig.url}/privacy`;

export const metadata: Metadata = {
  title: { absolute: ps.metaTitle },
  description: ps.metaDescription,
  alternates: { canonical: url },
  openGraph: { title: ps.metaTitle, description: ps.metaDescription, url, type: "website" },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        <BreadcrumbSchema
          items={[
            { name: "Home", url: siteConfig.url },
            { name: ps.heading, url },
          ]}
        />

        <section className="relative isolate overflow-hidden bg-night-field text-night-ink">
          <div aria-hidden="true" className="absolute inset-0 text-night-ink grid-lines pointer-events-none" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px rule-glow pointer-events-none" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-44 pb-16 md:pb-20">
            <Breadcrumbs
              tone="dark"
              items={[
                { name: "Home", href: "/" },
                { name: ps.heading, href: "/privacy" },
              ]}
            />
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-night-ink leading-[1.0] tracking-tight mb-7">
              {ps.heading}
            </h1>
            <p className="text-lg md:text-xl text-night-soft-ink leading-relaxed max-w-3xl">{ps.intro}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-night-muted-ink">
              Laatst bijgewerkt: {ps.updated}
            </p>
          </div>
        </section>

        <SectionShell variant="white">
          <div className="max-w-3xl">
            {ps.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-ink mt-14 first:mt-0 mb-6 tracking-tight">
                  {section.heading}
                </h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
          </div>
        </SectionShell>
      </main>
      <Footer />
    </>
  );
}

function Block({ block }: { block: PrivacyBlock }) {
  if ("p" in block) {
    return <p className="text-ink-soft leading-relaxed text-lg my-5">{block.p}</p>;
  }
  if ("list" in block) {
    return (
      <ul className="my-6 space-y-2 list-disc pl-6 text-ink-soft">
        {block.list.map((item) => (
          <li key={item} className="leading-relaxed text-lg pl-1">
            {item}
          </li>
        ))}
      </ul>
    );
  }
  const { purpose } = block;
  const rows = [
    ["Welke gegevens", purpose.data],
    ["Waarvoor", purpose.why],
    ["Grondslag", purpose.basis],
    ["Hoe lang", purpose.retention],
  ];
  return (
    <div className="my-8 rounded-xl border border-rule bg-surface p-6">
      <h3 className="font-display font-bold text-xl text-ink mb-4">{purpose.title}</h3>
      <dl className="space-y-3">
        {rows.map(([term, text]) => (
          <div key={term} className="sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted pt-1">{term}</dt>
            <dd className="text-ink-soft leading-relaxed">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
