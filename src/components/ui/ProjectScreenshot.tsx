"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteCopy } from "@/data/portfolio";
import { formatDate } from "@/lib/format-date";
import { DocumentDialog } from "./DocumentDialog";

type GalleryImage = {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
  date?: string;
};

function ScreenshotCaption({ image }: { image: GalleryImage }) {
  return (
    <>
      {image.caption}
      {image.date && <> · {siteCopy.capturedOn} <time dateTime={image.date}>{formatDate(image.date)}</time></>}
    </>
  );
}

export function ProjectScreenshot({ title, images }: {
  title: string;
  images: GalleryImage[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const openingIndex = useRef(0);
  const screenshotScroll = useRef<HTMLDivElement>(null);
  const [first, ...thumbnails] = images;
  const currentImage = activeIndex === null ? undefined : images[activeIndex];
  const canNavigate = activeIndex !== null && images.length > 1;
  const isTall = currentImage && currentImage.height > currentImage.width * 1.25;

  useEffect(() => {
    if (screenshotScroll.current) screenshotScroll.current.scrollTop = 0;
  }, [currentImage]);

  function openModal(index: number) {
    openingIndex.current = index;
    setActiveIndex(index);
  }

  const closeModal = useCallback(() => {
    setActiveIndex(null);
    triggers.current[openingIndex.current]?.focus({ preventScroll: true });
  }, []);

  const move = useCallback((step: number) => {
    setActiveIndex((index) =>
      index === null ? null : (index + step + images.length) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (!canNavigate) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [canNavigate, move]);

  if (!first) return null;

  return (
    <div className="mt-5">
      <figure>
        <button
          ref={(button) => { triggers.current[0] = button; }}
          type="button"
          aria-label={siteCopy.enlargeScreenshot(title)}
          className="group block min-h-11 w-full cursor-zoom-in rounded-md text-left"
          onClick={() => openModal(0)}
        >
          <span className="block aspect-[16/10] overflow-hidden rounded-md border border-border bg-surface transition-colors group-hover:border-primary">
            <Image
              src={first.src}
              alt={first.alt}
              width={first.width}
              height={first.height}
              sizes="(min-width: 1280px) 60vw, 100vw"
              loading="eager"
              className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </span>
        </button>
        <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <span><ScreenshotCaption image={first} /></span>
            <span aria-hidden="true">{siteCopy.enlarge}</span>
          </div>
        </figcaption>
      </figure>
      {thumbnails.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {thumbnails.map((image, index) => {
            const imageIndex = index + 1;
            return (
              <figure key={image.src} className="min-w-0">
                <button
                  ref={(button) => { triggers.current[imageIndex] = button; }}
                  type="button"
                  aria-label={siteCopy.openScreenshot(image.caption)}
                  className="block aspect-[16/10] min-h-11 min-w-11 w-full cursor-zoom-in overflow-hidden rounded-md border border-border bg-surface transition-colors hover:border-primary"
                  onClick={() => openModal(imageIndex)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 1280px) 20vw, (min-width: 640px) 33vw, 50vw"
                    loading="lazy"
                    className="size-full object-cover object-top"
                  />
                </button>
                <figcaption className="mt-2 font-mono text-xs wrap-anywhere text-muted-foreground">
                  <ScreenshotCaption image={image} />
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}
      {currentImage && activeIndex !== null && (
        <DocumentDialog title={currentImage.caption} closeLabel={siteCopy.closeScreenshot(title)} onClose={closeModal}>
          <div className="p-3 sm:p-5">
            {canNavigate && (
              <div className="mb-2 flex items-center justify-between gap-2">
                <button type="button" className="action-primary min-h-11" onClick={() => move(-1)}>
                  <ChevronLeft size={16} aria-hidden="true" />
                  {siteCopy.previousScreenshot}
                </button>
                <span aria-live="polite" className="font-mono text-xs text-muted-foreground">
                  {siteCopy.screenshotPosition(activeIndex + 1, images.length)}
                </span>
                <button type="button" className="action-primary min-h-11" onClick={() => move(1)}>
                  {siteCopy.nextScreenshot}
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
            <figure>
              {isTall ? (
                <div
                  ref={screenshotScroll}
                  role="region"
                  aria-label={siteCopy.tallScreenshotHint}
                  tabIndex={0}
                  style={{ maxWidth: currentImage.width }}
                  className="mx-auto max-h-[78dvh] overflow-y-auto rounded border border-border"
                >
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    width={currentImage.width}
                    height={currentImage.height}
                    sizes="(min-width: 1024px) 64rem, 100vw"
                    className="block h-auto w-full"
                  />
                </div>
              ) : (
                <Image
                  src={currentImage.src}
                  alt={currentImage.alt}
                  width={currentImage.width}
                  height={currentImage.height}
                  sizes="(min-width: 1024px) 64rem, 100vw"
                  className="mx-auto h-auto max-h-[78dvh] w-auto max-w-full rounded border border-border object-contain"
                />
              )}
              <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
                <ScreenshotCaption image={currentImage} />
                {isTall && <span className="mt-1 block">{siteCopy.tallScreenshotHint}</span>}
              </figcaption>
            </figure>
          </div>
        </DocumentDialog>
      )}
    </div>
  );
}
