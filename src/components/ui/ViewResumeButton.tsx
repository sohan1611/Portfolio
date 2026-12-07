"use client";

import type { ReactNode } from "react";
import { portfolioData, resumeLink, siteCopy } from "@/data/portfolio";

import { PdfViewerButton } from "./PdfViewerButton";

interface ViewResumeButtonProps {
  className?: string;
  label?: string;
  ariaLabel?: string;
  children?: ReactNode;
}

export function ViewResumeButton({
  className = "action-secondary",
  label = siteCopy.viewResume,
  ariaLabel,
  children,
}: ViewResumeButtonProps) {
  return (
    <PdfViewerButton
      fileUrl={portfolioData.personal.resumeUrl}
      title={siteCopy.resumeViewerTitle(portfolioData.personal.name)}
      label={label}
      iframeTitle={resumeLink.name}
      closeLabel={siteCopy.closeResumeViewer}
      className={className}
      ariaLabel={ariaLabel}
    >
      {children}
    </PdfViewerButton>
  );
}
