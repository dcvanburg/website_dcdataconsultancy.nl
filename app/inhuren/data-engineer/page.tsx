import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { dataEngineeringPage, siteConfig } from "@/lib/site-content";

export const metadata: Metadata = {
  title: { absolute: dataEngineeringPage.metaTitle },
  description: dataEngineeringPage.metaDescription,
  alternates: { canonical: `${siteConfig.url}/inhuren/data-engineer` },
  openGraph: {
    title: dataEngineeringPage.metaTitle,
    description: dataEngineeringPage.metaDescription,
    url: `${siteConfig.url}/inhuren/data-engineer`,
    type: "website",
  },
};

export default function DataEngineeringPage() {
  return <ServicePageTemplate data={dataEngineeringPage} />;
}
