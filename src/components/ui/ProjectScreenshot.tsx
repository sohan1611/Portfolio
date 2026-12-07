"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { siteCopy } from "@/data/portfolio";
import { DocumentDialog } from "./DocumentDialog";

export function ProjectScreenshot({ src, title }: { src: string; title: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeModal = useCallback(() => {
    setIsOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }, []);
  const caption = siteCopy.screenshotCaption(title);
  const alt = siteCopy.previewAlt(title);

  return (
    <figure className="mt-5">
      <button
        ref={trigger}
        type="button"
        aria-label={siteCopy.enlargeScreenshot(title)}
        className="group block w-full cursor-zoom-in rounded-md text-left"
        onClick={() => setIsOpen(true)}
      >
        <span className="block aspect-[16/10] overflow-hidden rounded-md border border-border bg-surface transition-colors group-hover:border-primary">
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={750}
            sizes="(min-width: 1280px) 60vw, 100vw"
            loading="eager"
            className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </span>
      </button>
      <figcaption className="mt-2 flex items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
        <span>{caption}</span>
        <span aria-hidden="true">{siteCopy.enlarge}</span>
      </figcaption>
      {isOpen && (
        <DocumentDialog title={caption} closeLabel={siteCopy.closeScreenshot(title)} onClose={closeModal}>
          <div className="p-3 sm:p-5">
            <Image
              src={src}
              alt={alt}
              width={1200}
              height={750}
              sizes="(min-width: 1024px) 64rem, 100vw"
              className="mx-auto h-auto max-h-[78dvh] w-auto max-w-full rounded border border-border object-contain"
            />
          </div>
        </DocumentDialog>
      )}
    </figure>
  );
}
