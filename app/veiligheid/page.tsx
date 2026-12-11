import LegalPage, { legalMetadata } from "@/components/LegalPage";
import { securityPage } from "@/lib/security-page";

export const metadata = legalMetadata(securityPage);

export default function VeiligheidPage() {
  return <LegalPage doc={securityPage} />;
}
