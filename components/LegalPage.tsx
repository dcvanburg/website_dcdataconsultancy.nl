import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BreadcrumbSchema } from "@/components/SchemaMarkup";
import { siteConfig } from "@/lib/site-content";

// Text-only page for the footer documents (privacy, security, terms).
export type LegalBlock = { p: string } | { list: string[] } | { h3: string };
export type LegalDoc = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro?: string;
  updated: string;
  sections: { heading: string; blocks: LegalBlock[] }[];
};

export function legalMetadata(doc: LegalDoc): Metadata {
  const url = `${siteConfig.url}${doc.path}`;
  return {
    title: { absolute: doc.metaTitle },
    description: doc.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: doc.metaTitle, description: doc.metaDescription, url, type: "website" },
  };
}

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <Header />
      <main>
        <BreadcrumbSchema
          items={[
            { name: "Home", url: siteConfig.url },
            { name: doc.heading, url: `${siteConfig.url}${doc.path}` },
          ]}
        />
        {/* Dark title band: the header is transparent over a dark top. */}
        <section className="bg-night-field text-night-ink">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-40 pb-12">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-night-ink tracking-tight">{doc.heading}</h1>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-night-muted-ink">
              Laatst bijgewerkt: {doc.updated}
            </p>
          </div>
        </section>
        <article className="surface-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 text-ink-soft leading-relaxed">
            {doc.intro && <p className="mb-10">{doc.intro}</p>}
            {doc.sections.map((section) => (
              <section key={section.heading} className="mb-10">
                <h2 className="font-display font-bold text-xl md:text-2xl text-ink mb-4 tracking-tight">{section.heading}</h2>
                {section.blocks.map((block, i) => (
                  <Block key={i} block={block} />
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if ("h3" in block) return <h3 className="font-display font-semibold text-ink mt-6 mb-2">{block.h3}</h3>;
  if ("list" in block) {
    return (
      <ul className="my-3 space-y-1 list-disc pl-6">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p className="my-3">{block.p}</p>;
}
