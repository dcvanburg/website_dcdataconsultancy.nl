import { notFound } from "next/navigation";
import PlatformPageTemplate, { platformMetadata } from "@/components/PlatformPageTemplate";
import { platformPages } from "@/lib/platform-pages";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => platformPages.find((p) => p.slug && p.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return platformPages.filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = find((await params).slug);
  return page ? platformMetadata(page) : {};
}

export default async function PlatformSubPage({ params }: Props) {
  const page = find((await params).slug);
  if (!page) notFound();
  return <PlatformPageTemplate page={page} />;
}
