import { Achievements } from "@/components/sections/Achievements";
import { Reveal } from "@/components/ui/Reveal";
import { certificationsLink } from "@/data/portfolio";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(certificationsLink);

export default function CertificationsPage() {
  return (
    <div className="page-shell">
      <Reveal once>
        <h1 className="page-title">{certificationsLink.name}</h1>
        <p className="page-lead">{certificationsLink.description}</p>
      </Reveal>
      <Achievements />
    </div>
  );
}
