import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { analyticsEngineeringPage, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: analyticsEngineeringPage.metaTitle,
  description: analyticsEngineeringPage.metaDescription,
  alternates: { canonical: `${siteConfig.url}/inhuren/analytics-engineer` },
  openGraph: {
    title: analyticsEngineeringPage.metaTitle,
    description: analyticsEngineeringPage.metaDescription,
    url: `${siteConfig.url}/inhuren/analytics-engineer`,
    type: "website",
  },
};

export default function AnalyticsEngineeringPage() {
  return <ServicePageTemplate data={analyticsEngineeringPage} />;
}
