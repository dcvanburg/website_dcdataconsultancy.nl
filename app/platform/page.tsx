import Link from "next/link";
import { ArrowRight, Check, Building2, Cloud } from "lucide-react";
import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import {
  PlatformShell, PlatformHero, ProblemsSection, FeaturesSection, StepsSection, FaqSection, MoreOnPlatform, platformMetadata,
} from "@/components/platform/sections";
import { HubDiagram } from "@/components/platform/visuals";
import { productHome } from "@/lib/site-content";
import { getPlatformPage, hosting } from "@/lib/platform-pages";

const page = getPlatformPage("");
export const metadata = platformMetadata(page);

export default function PlatformPage() {
  return (
    <PlatformShell page={page}>
      <PlatformHero page={page} layout="stacked" visual={
          // Framed like the homepage diagram, from desktop up; on phones the space goes to the cards.
          <div className="lg:rounded-2xl lg:border lg:border-white/10 lg:bg-white/[0.03] lg:p-8">
            <HubDiagram platform={productHome.howItWorks.platform} detailed />
          </div>
        } />
      <ProblemsSection page={page} style="cards" variant="canvas" />
      <FeaturesSection page={page} variant="white" />
      <SectionShell variant="canvas" eyebrow={hosting.eyebrow} heading={hosting.heading} intro={hosting.intro}>
        <div className="grid md:grid-cols-2 gap-4">
          {hosting.options.map((o, i) => {
            const Icon = i === 0 ? Building2 : Cloud;
            return (
              <Reveal key={o.title} delay={i * 80} className="rounded-2xl border border-rule bg-surface p-8">
                <span className="w-12 h-12 rounded-xl bg-brand-soft flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6 text-brand" aria-hidden="true" />
                </span>
                <h3 className="font-display font-bold text-2xl text-ink tracking-tight mb-2">{o.title}</h3>
                <p className="text-ink-soft leading-relaxed mb-6">{o.text}</p>
                <ul className="space-y-3">
                  {o.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-ink">
                      <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
        <Link href={hosting.link.href} className="group mt-8 inline-flex items-center gap-1.5 font-display font-semibold text-ink hover:text-brand transition-colors">
          {hosting.link.label}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </Link>
      </SectionShell>
      <MoreOnPlatform page={page} variant="white" />
      <StepsSection page={page} variant="canvas" />
      <FaqSection page={page} variant="white" />
    </PlatformShell>
  );
}
