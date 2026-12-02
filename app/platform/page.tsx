import PlatformPageTemplate, { platformMetadata } from "@/components/PlatformPageTemplate";
import { platformPages } from "@/lib/platform-pages";

const page = platformPages[0];

export const metadata = platformMetadata(page);

export default function PlatformPage() {
  return <PlatformPageTemplate page={page} />;
}
