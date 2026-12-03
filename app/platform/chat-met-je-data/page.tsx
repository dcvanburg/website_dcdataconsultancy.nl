import SectionShell from "@/components/ui/SectionShell";
import ChatMockup from "@/components/ui/ChatMockup";
import {
  PlatformShell, PlatformHero, ProblemsSection, FeaturesSection, StepsSection, FaqSection, MoreOnPlatform, platformMetadata,
} from "@/components/platform/sections";
import { AiLogoRow, ConnectMock } from "@/components/platform/visuals";
import { getPlatformPage } from "@/lib/platform-pages";

const page = getPlatformPage("chat-met-je-data");
export const metadata = platformMetadata(page);

export default function ChatPage() {
  return (
    <PlatformShell page={page}>
      <PlatformHero page={page} visual={<ChatMockup data={page.demo} />} />
      <SectionShell variant="white" eyebrow="AI-tools" heading="Werkt in de AI-tool die je al gebruikt.">
        <AiLogoRow />
      </SectionShell>
      <FeaturesSection page={page} variant="canvas" style="numbered" />
      <StepsSection page={page} variant="white" aside={<ConnectMock />} />
      <ProblemsSection page={page} variant="canvas" />
      <FaqSection page={page} variant="white" />
      <MoreOnPlatform page={page} variant="canvas" />
    </PlatformShell>
  );
}
