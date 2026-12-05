import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OpenSearchButton } from "@/components/ui/OpenSearchButton";
import { homeLink, projectsLink, siteCopy } from "@/data/portfolio";

export const metadata: Metadata = {
  title: siteCopy.notFoundMetadataTitle,
  description: siteCopy.missingPage,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="page-shell">
      <h1 className="page-title">{siteCopy.pageNotFound}</h1>
      <p className="page-lead">{siteCopy.missingPage}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-6">
        <Link href={projectsLink.href} className="action-primary">{siteCopy.exploreWork} <ArrowRight size={16} aria-hidden="true" /></Link>
        <Link href={homeLink.href} className="action-secondary">{homeLink.name}</Link>
        <OpenSearchButton />
      </div>
    </div>
  );
}
