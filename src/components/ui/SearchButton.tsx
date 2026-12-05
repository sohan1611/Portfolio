"use client";

import { Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { siteCopy } from "@/data/portfolio";

export const OPEN_COMMAND_PALETTE = "open-command-palette";

export function SearchButton({ inHeader = false }: { inHeader?: boolean }) {
  const shortcut = useRef<HTMLElement>(null);

  useEffect(() => {
    if (shortcut.current && /Mac/i.test(navigator.platform)) {
      shortcut.current.textContent = "⌘ K";
    }
  }, []);

  return (
    <button
      type="button"
      aria-label={inHeader ? siteCopy.search : undefined}
      className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-1 ${inHeader ? "w-11 md:w-auto md:px-3" : "px-4"}`}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE));
      }}
    >
      <Search className="h-4 w-4" aria-hidden="true" />
      <span className={inHeader ? "hidden md:inline" : undefined}>
        {inHeader ? siteCopy.search : siteCopy.searchTheSite}
      </span>
      {inHeader && (
        <kbd ref={shortcut} aria-hidden="true" className="hidden rounded border border-border px-1.5 py-0.5 font-display text-xs text-muted-foreground md:inline">
          Ctrl K
        </kbd>
      )}
    </button>
  );
}
