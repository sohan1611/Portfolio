"use client";

import { Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { siteCopy } from "@/data/portfolio";
import { DocumentDialog } from "./DocumentDialog";

interface DiagramViewerProps {
  title: string;
  naturalWidth: number;
  children: ReactNode;
  enlarged: ReactNode;
}

export function DiagramViewer({ title, naturalWidth, children, enlarged }: DiagramViewerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialogTitle = siteCopy.systemDiagramTitle(title);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setZoomed(false);
    trigger.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      {children}
      <button
        ref={trigger}
        type="button"
        className="action-primary"
        aria-label={siteCopy.enlargeDiagramFor(title)}
        onClick={() => setIsOpen(true)}
      >
        <Maximize2 size={16} aria-hidden="true" />
        {siteCopy.enlargeDiagram}
      </button>

      {isOpen && (
        <DocumentDialog title={dialogTitle} closeLabel={siteCopy.closeDiagram} onClose={closeModal}>
          <div className="p-3 sm:p-5">
            <button type="button" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)} className="action-primary">
              {zoomed ? <ZoomOut size={16} aria-hidden="true" /> : <ZoomIn size={16} aria-hidden="true" />}
              {zoomed ? siteCopy.zoomOut : siteCopy.zoomIn}
            </button>
            <div
              role="region"
              aria-label={siteCopy.systemDiagramLabel}
              tabIndex={0}
              className="max-h-[75dvh] overflow-auto overscroll-contain rounded border border-border bg-background p-3"
            >
              <div style={{ width: zoomed ? naturalWidth * 1.6 : "100%" }}>{enlarged}</div>
            </div>
          </div>
        </DocumentDialog>
      )}
    </>
  );
}
