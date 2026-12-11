import LegalPage, { legalMetadata } from "@/components/LegalPage";
import { privacyStatement } from "@/lib/privacy-statement";

export const metadata = legalMetadata(privacyStatement);

export default function PrivacyPage() {
  return <LegalPage doc={privacyStatement} />;
}
