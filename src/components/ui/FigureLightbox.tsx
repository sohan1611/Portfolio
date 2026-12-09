"use client";

import Image from "next/image";
import { ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { siteCopy } from "@/data/portfolio";
import { DocumentDialog } from "./DocumentDialog";

interface FigureLightboxProps {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export function FigureLightbox({ src, width, height, alt, caption }: FigureLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setZoomed(false);
    trigger.current?.focus({ preventScroll: true });
  }, []);

  return (
    <figure className="min-w-0">
      <button
        ref={trigger}
        type="button"
        aria-label={siteCopy.enlargeFigure(caption)}
        onClick={() => setIsOpen(true)}
        className="block min-h-11 w-full cursor-zoom-in overflow-hidden rounded-md border border-border bg-white p-2"
      >
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="mx-auto h-auto max-h-[28rem] w-auto max-w-full"
        />
      </button>
      <figcaption className="mt-2 font-mono text-xs text-muted-foreground">{caption}</figcaption>

      {isOpen && (
        <DocumentDialog title={caption} closeLabel={siteCopy.closeFigure} onClose={closeModal}>
          <div className="p-3 sm:p-5">
            <button type="button" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)} className="action-primary">
              {zoomed ? <ZoomOut size={16} aria-hidden="true" /> : <ZoomIn size={16} aria-hidden="true" />}
              {zoomed ? siteCopy.zoomOut : siteCopy.zoomIn}
            </button>
            <div
              role="region"
              aria-label={caption}
              tabIndex={zoomed ? 0 : undefined}
              className={`rounded border border-border bg-white p-2 ${zoomed ? "max-h-[75dvh] overflow-auto overscroll-contain" : "overflow-hidden"}`}
            >
              <Image
                src={src}
                width={width}
                height={height}
                alt={alt}
                sizes="100vw"
                className={zoomed ? "h-auto w-[200%] max-w-none" : "mx-auto h-auto max-h-[75dvh] w-full object-contain"}
              />
            </div>
          </div>
        </DocumentDialog>
      )}
    </figure>
  );
}
