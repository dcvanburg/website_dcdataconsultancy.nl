import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import {
  PlatformShell, PlatformHero, ProblemsSection, FeaturesSection, StepsSection, FaqSection, MoreOnPlatform, platformMetadata,
} from "@/components/platform/sections";
import { WarehouseVisual } from "@/components/platform/visuals";
import { getPlatformPage, warehouseExplainer as ex } from "@/lib/platform-pages";

const page = getPlatformPage("datawarehouse");
export const metadata = platformMetadata(page);

export default function DatawarehousePage() {
  return (
    <PlatformShell page={page}>
      <PlatformHero page={page} visual={<WarehouseVisual />} />
      <SectionShell variant="white" eyebrow={ex.eyebrow} heading={ex.heading}>
        <div className="grid md:grid-cols-2 gap-4">
          {[ex.left, ex.right].map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 80}
              className={`rounded-2xl p-8 border ${i ? "border-brand/30 bg-brand-soft/40" : "border-rule bg-canvas"}`}
            >
              <h3 className="font-display font-bold text-2xl text-ink tracking-tight mb-3">{c.title}</h3>
              <p className="text-ink-soft leading-relaxed text-lg">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </SectionShell>
      <ProblemsSection page={page} variant="canvas" />
      <FeaturesSection page={page} variant="white" />
      <StepsSection page={page} variant="canvas" />
      <FaqSection page={page} variant="white" />
      <MoreOnPlatform page={page} variant="canvas" />
    </PlatformShell>
  );
}
