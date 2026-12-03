import { Check } from "lucide-react";
import SectionShell from "@/components/ui/SectionShell";
import Reveal from "@/components/ui/Reveal";
import ChatMockup from "@/components/ui/ChatMockup";
import {
  PlatformShell, PlatformHero, ProblemsSection, StepsSection, FaqSection, MoreOnPlatform, platformMetadata,
} from "@/components/platform/sections";
import { ForecastChart } from "@/components/platform/visuals";
import { getPlatformPage } from "@/lib/platform-pages";

const page = getPlatformPage("prognoses");
export const metadata = platformMetadata(page);

export default function PrognosesPage() {
  return (
    <PlatformShell page={page}>
      <PlatformHero page={page} visual={<ChatMockup data={page.demo} />} />
      <ProblemsSection page={page} variant="white" />
      <SectionShell variant="night" eyebrow="Oplossing" heading={page.features.heading}>
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7"><ForecastChart /></Reveal>
          <ul className="lg:col-span-5 space-y-6">
            {page.features.items.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 60} className="flex gap-4">
                <Check className="w-5 h-5 text-brand-bright shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-lg text-night-ink tracking-tight mb-1">{f.title}</h3>
                  <p className="text-night-soft-ink leading-relaxed">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </SectionShell>
      <StepsSection page={page} variant="canvas" />
      <FaqSection page={page} variant="white" />
      <MoreOnPlatform page={page} variant="canvas" />
    </PlatformShell>
  );
}
