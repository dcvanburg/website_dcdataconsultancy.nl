import type { Metadata } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/lib/site-content";
import { OrganizationSchema, WebsiteSchema, PersonSchema } from "@/components/SchemaMarkup";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Het Data & AI platform voor betere en snellere beslissingen | DC Data Consultancy",
    template: "%s | DC Data Consultancy",
  },
  description:
    "Wij brengen je ERP, boekhouding, webshop en CRM samen op één plek, in je eigen cloud of als dienst, zodat je vragen stelt in ChatGPT, Copilot of Claude en sneller betere keuzes maakt. Eerste werkende producten binnen 2 weken.",
  keywords: [
    "chatten met je data",
    "AI op eigen bedrijfsdata",
    "ChatGPT koppelen aan ERP",
    "Copilot bedrijfsdata",
    "Claude bedrijfsdata",
    "MCP server bedrijfsdata",
    "Exact Online AI",
    "dataplatform MKB",
    "AI data analyse",
    "data engineering consultancy",
    "freelance data engineer",
    "analytics engineering consultant",
  ],
  authors: [{ name: "Dennis van Burg", url: siteConfig.linkedin }],
  creator: "Dennis van Burg",
  publisher: "DC Data Consultancy",
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Het Data & AI platform voor betere en snellere beslissingen | DC Data Consultancy",
    description:
      "Al je bedrijfsdata op één plek, in je eigen cloud of als dienst. Stel je vragen in ChatGPT, Copilot of Claude. Eerste werkende producten binnen 2 weken.",
    images: [
      {
        url: "/images/og-default.png",
        width: 1200,
        height: 630,
        alt: "DC Data Consultancy. Chat met je bedrijfsdata.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Het Data & AI platform voor betere en snellere beslissingen | DC Data Consultancy",
    description:
      "Al je bedrijfsdata op één plek, in je eigen cloud of als dienst. Stel je vragen in ChatGPT, Copilot of Claude. Eerste werkende producten binnen 2 weken.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
    languages: { "nl-NL": siteConfig.url },
  },
  category: "Technology",
  formatDetection: { email: false, address: false, telephone: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${inter.variable} ${manrope.variable} ${mono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink font-sans">
        <OrganizationSchema />
        <WebsiteSchema />
        <PersonSchema />
        {children}
      </body>
    </html>
  );
}
