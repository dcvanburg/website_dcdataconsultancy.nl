import LegalPage, { legalMetadata } from "@/components/LegalPage";
import { termsPage } from "@/lib/terms-page";

export const metadata = legalMetadata(termsPage);

export default function AlgemeneVoorwaardenPage() {
  return <LegalPage doc={termsPage} />;
}
