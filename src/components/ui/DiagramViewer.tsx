"use client";

import { Download, Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { siteCopy } from "@/data/portfolio";
import { DocumentDialog } from "./DocumentDialog";

interface DiagramViewerProps {
  title: string;
  naturalWidth: number;
  children: ReactNode;
  enlarged: ReactNode;
}

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const SVG_STYLE = `
svg{font-family:Lato,Arial,sans-serif}
.fill-accent{fill:#A96A49}.fill-background{fill:#121518}.fill-foreground{fill:#EDF0F2}
.fill-muted-foreground{fill:#AAB1B8}.fill-surface{fill:#1B2025}
.stroke-accent{stroke:#A96A49}.stroke-border{stroke:#323A43}
.text-muted-foreground{color:#AAB1B8;fill:#AAB1B8}
.font-mono{font-family:"JetBrains Mono",Consolas,monospace}
.font-sans{font-family:Lato,Arial,sans-serif}
`;

function slugify(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export function DiagramViewer({ title, naturalWidth, children, enlarged }: DiagramViewerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const inlineDiagram = useRef<HTMLDivElement>(null);
  const enlargedDiagram = useRef<HTMLDivElement>(null);
  const dialogTitle = siteCopy.systemDiagramTitle(title);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setZoomed(false);
    trigger.current?.focus({ preventScroll: true });
  }, []);

  function downloadSvg() {
    const wrapper = isOpen ? enlargedDiagram.current : inlineDiagram.current;
    const svg = wrapper?.querySelector("svg");
    if (!svg) return;

    const { width, height } = svg.viewBox.baseVal;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttributeNS("http://www.w3.org/2000/xmlns/", "xmlns", SVG_NAMESPACE);
    clone.setAttribute("width", String(width));
    clone.setAttribute("height", String(height));
    clone.removeAttribute("style");

    const style = document.createElementNS(SVG_NAMESPACE, "style");
    style.textContent = SVG_STYLE;
    const background = document.createElementNS(SVG_NAMESPACE, "rect");
    background.setAttribute("width", "100%");
    background.setAttribute("height", "100%");
    background.setAttribute("fill", "#121518");
    clone.prepend(style, background);

    const xml = new XMLSerializer().serializeToString(clone);
    const blob = new Blob(['<?xml version="1.0" encoding="UTF-8"?>\n', xml], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slugify(title)}-system-diagram.svg`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  const downloadButton = (
    <button type="button" aria-label={siteCopy.downloadSvgFor(title)} onClick={downloadSvg} className="action-secondary">
      <Download size={16} aria-hidden="true" />
      {siteCopy.downloadSvg}
    </button>
  );

  return (
    <>
      <div ref={inlineDiagram}>{children}</div>
      <div className="flex flex-wrap items-center gap-x-5">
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
        {downloadButton}
      </div>

      {isOpen && (
        <DocumentDialog title={dialogTitle} closeLabel={siteCopy.closeDiagram} onClose={closeModal}>
          <div className="p-3 sm:p-5">
            <div className="flex flex-wrap items-center gap-x-5">
              <button type="button" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)} className="action-primary">
                {zoomed ? <ZoomOut size={16} aria-hidden="true" /> : <ZoomIn size={16} aria-hidden="true" />}
                {zoomed ? siteCopy.zoomOut : siteCopy.zoomIn}
              </button>
              {downloadButton}
            </div>
            <div
              role="region"
              aria-label={siteCopy.systemDiagramLabel}
              tabIndex={0}
              className="max-h-[75dvh] overflow-auto overscroll-contain rounded border border-border bg-background p-3"
            >
              <div ref={enlargedDiagram} style={{ width: zoomed ? naturalWidth * 1.6 : "100%" }}>{enlarged}</div>
            </div>
          </div>
        </DocumentDialog>
      )}
    </>
  );
}
