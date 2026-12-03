import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { dataAnalyticsPage, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: dataAnalyticsPage.metaTitle,
  description: dataAnalyticsPage.metaDescription,
  alternates: { canonical: `${siteConfig.url}/inhuren/data-analist` },
  openGraph: {
    title: dataAnalyticsPage.metaTitle,
    description: dataAnalyticsPage.metaDescription,
    url: `${siteConfig.url}/inhuren/data-analist`,
    type: "website",
  },
};

export default function DataAnalyticsPage() {
  return <ServicePageTemplate data={dataAnalyticsPage} />;
}
