import {
  PlatformShell, PlatformHero, ProblemsSection, FeaturesSection, StepsSection, FaqSection, MoreOnPlatform, platformMetadata,
} from "@/components/platform/sections";
import { TrustVisual } from "@/components/platform/visuals";
import { getPlatformPage } from "@/lib/platform-pages";

const page = getPlatformPage("veiligheid-en-privacy");
export const metadata = platformMetadata(page);

export default function VeiligheidEnPrivacyPage() {
  return (
    <PlatformShell page={page}>
      <PlatformHero page={page} visual={<TrustVisual />} />
      <ProblemsSection page={page} style="cards" variant="canvas" />
      <FeaturesSection page={page} variant="white" />
      <StepsSection page={page} variant="canvas" />
      <FaqSection page={page} variant="white" />
      <MoreOnPlatform page={page} variant="canvas" />
    </PlatformShell>
  );
}
