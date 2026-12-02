import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BreadcrumbSchema } from "@/components/SchemaMarkup";
import PageHero from "@/components/ui/PageHero";
import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import QuestionList from "@/components/ui/QuestionList";
import CtaBanner from "@/components/ui/CtaBanner";
import { examplesPage as e, siteConfig } from "@/lib/site-content";

const url = `${siteConfig.url}/voorbeelden`;

export const metadata: Metadata = {
  title: e.metaTitle,
  description: e.metaDescription,
  alternates: { canonical: url },
  openGraph: { title: e.metaTitle, description: e.metaDescription, url, type: "website" },
};

export default function VoorbeeldenPage() {
  return (
    <>
      <Header />
      <main>
        <BreadcrumbSchema
          items={[
            { name: "Home", url: siteConfig.url },
            { name: "Voorbeelden", url },
          ]}
        />
        <PageHero
          eyebrow={e.hero.eyebrow}
          heading={e.hero.heading}
          subheading={e.hero.subheading}
          primaryCta={e.cta.cta}
          breadcrumbs={[
            { name: "Home", href: "/" },
            { name: "Voorbeelden", href: "/voorbeelden" },
          ]}
        />

        {e.roles.map((role, i) => (
          <SectionShell
            key={role.id}
            id={role.id}
            variant={i % 2 === 0 ? "white" : "canvas"}
            heading={role.title}
            intro={role.intro}
          >
            <QuestionList questions={role.questions} />
          </SectionShell>
        ))}

        <SectionShell
          variant="night"
          eyebrow={e.automation.eyebrow}
          heading={e.automation.heading}
          intro={e.automation.intro}
        >
          <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {e.automation.items.map((item, i) => (
              <Reveal
                as="li"
                key={item.when}
                delay={i * 70}
                className="rounded-xl border border-white/10 bg-night-elevated p-6"
              >
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-bright mb-3">{item.when}</p>
                <p className="text-night-ink leading-relaxed">{item.what}</p>
              </Reveal>
            ))}
          </ul>
        </SectionShell>

        <CtaBanner content={e.cta} />
      </main>
      <Footer />
    </>
  );
}
