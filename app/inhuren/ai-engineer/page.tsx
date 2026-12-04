import type { Metadata } from "next";
import AiInterfacePageContent from "@/components/AiInterfacePageContent";
import { aiInterfacePage, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: { absolute: aiInterfacePage.metaTitle },
  description: aiInterfacePage.metaDescription,
  alternates: { canonical: `${siteConfig.url}/inhuren/ai-engineer` },
  openGraph: {
    title: aiInterfacePage.metaTitle,
    description: aiInterfacePage.metaDescription,
    url: `${siteConfig.url}/inhuren/ai-engineer`,
    type: "website",
  },
};

export default function AiInterfacePage() {
  return <AiInterfacePageContent />;
}
