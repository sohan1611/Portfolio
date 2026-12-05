"use client";

import { portfolioData, resumeLink, siteCopy } from "@/data/portfolio";

import { PdfViewerButton } from "./PdfViewerButton";

interface ViewResumeButtonProps {
  className?: string;
  label?: string;
}

export function ViewResumeButton({ className = "action-secondary", label = siteCopy.viewResume }: ViewResumeButtonProps) {
  return (
    <PdfViewerButton
      fileUrl={portfolioData.personal.resumeUrl}
      title={siteCopy.resumeViewerTitle(portfolioData.personal.name)}
      label={label}
      iframeTitle={resumeLink.name}
      closeLabel={siteCopy.closeResumeViewer}
      className={className}
      icon={null}
    />
  );
}
