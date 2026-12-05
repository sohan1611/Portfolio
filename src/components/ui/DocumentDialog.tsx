"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { siteCopy } from "@/data/portfolio";
import { focusableSelector, lockBodyScroll, trapTab } from "@/lib/site-interactions";

export function DocumentDialog({ title, closeLabel, onClose, children }: {
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const titleId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const unlock = lockBodyScroll();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (panel.current) {
        trapTab(event, Array.from(panel.current.querySelectorAll<HTMLElement>(focusableSelector)));
      }
    }

    closeButton.current?.focus({ preventScroll: true });
    document.addEventListener("keydown", onKeyDown);
    return () => {
      unlock();
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-3 sm:p-6 print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-document-dialog=""
      onClick={onClose}
    >
      <div
        ref={panel}
        className="max-h-[calc(100dvh-1.5rem)] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-md border border-border bg-surface shadow-xl sm:max-h-[calc(100dvh-3rem)]"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-surface px-4 py-1.5 sm:px-5">
          <h2 id={titleId} className="text-lg leading-snug font-bold">{title}</h2>
          <button
            type="button"
            ref={closeButton}
            onClick={onClose}
            aria-label={closeLabel}
            className="action-primary shrink-0"
          >
            {siteCopy.close} <kbd aria-hidden="true" className="font-mono text-xs font-normal text-muted-foreground">{siteCopy.escape}</kbd>
          </button>
        </header>
        {children}
      </div>
    </div>,
    document.body,
  );
}
