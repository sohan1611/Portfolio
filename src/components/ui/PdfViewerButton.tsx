"use client";

import { useCallback, useRef, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { siteCopy } from "@/data/portfolio";
import { DocumentDialog } from "./DocumentDialog";

interface PdfViewerButtonProps {
  fileUrl: string;
  title: string;
  label: string;
  iframeTitle: string;
  closeLabel: string;
  className?: string;
  ariaLabel?: string;
  // The rendered element crosses the server/client boundary on project pages.
  icon?: ReactNode;
  children?: ReactNode;
}

export function PdfViewerButton({
  fileUrl,
  title,
  label,
  iframeTitle,
  closeLabel,
  className = "action-secondary",
  ariaLabel,
  icon,
  children,
}: PdfViewerButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setIsOpen(true)}
        className={className}
        aria-label={ariaLabel ?? (children ? label : undefined)}
      >
        {children ?? <>{icon}{label}</>}
      </button>

      {isOpen && (
        <DocumentDialog title={title} closeLabel={closeLabel} onClose={closeModal}>
          <div className="p-3 sm:p-5">
            <iframe
              src={`${fileUrl}#toolbar=0`}
              className="h-[65dvh] w-full rounded border border-border bg-background"
              title={iframeTitle}
              tabIndex={-1}
            />
            <div className="flex flex-wrap justify-end gap-x-5 pt-2">
              <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="action-secondary">{siteCopy.openNewTab}</a>
              <a href={fileUrl} download className="action-primary">{siteCopy.downloadOriginal} <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </DocumentDialog>
      )}
    </>
  );
}
