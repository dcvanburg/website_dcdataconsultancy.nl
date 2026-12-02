import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import {
  PlatformShell, PlatformHero, ProblemsSection, FeaturesSection, StepsSection, FaqSection, MoreOnPlatform, platformMetadata,
} from "@/components/platform/sections";
import { ReportMockup } from "@/components/platform/visuals";
import { getPlatformPage, reportGroups } from "@/lib/platform-pages";

const page = getPlatformPage("rapportages");
export const metadata = platformMetadata(page);

export default function RapportagesPage() {
  return (
    <PlatformShell page={page}>
      <PlatformHero page={page} visual={<ReportMockup />} />
      <ProblemsSection page={page} variant="white" style="cards" />
      <FeaturesSection page={page} variant="canvas" style="numbered" />
      <SectionShell variant="white" eyebrow={reportGroups.eyebrow} heading={reportGroups.heading}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {reportGroups.groups.map((g, i) => (
            <Reveal key={g.team} delay={(i % 5) * 50} className="rounded-xl border border-rule bg-canvas p-5">
              <p className="eyebrow eyebrow-brand mb-4">{g.team}</p>
              <ul className="space-y-3 text-sm text-ink-soft leading-snug">
                {g.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </SectionShell>
      <StepsSection page={page} variant="canvas" />
      <FaqSection page={page} variant="white" />
      <MoreOnPlatform page={page} variant="canvas" />
    </PlatformShell>
  );
}
