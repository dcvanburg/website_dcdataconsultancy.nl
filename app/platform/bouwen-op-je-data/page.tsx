import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import {
  PlatformShell, PlatformHero, FeaturesSection, StepsSection, FaqSection, MoreOnPlatform, CompareColumns, platformMetadata,
} from "@/components/platform/sections";
import { AppMockup } from "@/components/platform/visuals";
import { buildCompare, getPlatformPage } from "@/lib/platform-pages";

const page = getPlatformPage("bouwen-op-je-data");
export const metadata = platformMetadata(page);

export default function BouwenPage() {
  return (
    <PlatformShell page={page}>
      <PlatformHero page={page} visual={<AppMockup />} />
      <SectionShell variant="white" eyebrow={buildCompare.eyebrow} heading={buildCompare.heading}>
        <CompareColumns without={buildCompare.without} with={buildCompare.with} />
      </SectionShell>
      <FeaturesSection page={page} variant="canvas" />
      <SectionShell variant="white" eyebrow="Ideeën" heading="Wat bouw jij?">
        <ul className="flex flex-wrap gap-3">
          {buildCompare.ideas.map((idea, i) => (
            <Reveal as="li" key={idea} delay={i * 40} className="rounded-full border border-rule bg-canvas px-5 py-2.5 font-display font-medium text-ink">
              {idea}
            </Reveal>
          ))}
        </ul>
      </SectionShell>
      <StepsSection page={page} variant="canvas" />
      <FaqSection page={page} variant="white" />
      <MoreOnPlatform page={page} variant="canvas" />
    </PlatformShell>
  );
}
