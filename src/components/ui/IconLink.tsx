import type { ReactNode } from "react";

// A 44px icon-only external link. `label` appears as a small tooltip on hover and keyboard
// focus; `ariaLabel` (defaulting to `label`) is the accessible name, so it can name the project
// too. `relative z-10` keeps it clickable above a card's stretched link.
export function IconLink({ href, label, ariaLabel, children }: {
  href: string;
  label: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? label}
      className="group/icon relative z-10 grid size-11 place-items-center rounded-sm text-muted-foreground transition-colors hover:text-primary focus-visible:text-primary"
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-full right-0 z-20 whitespace-nowrap rounded-sm border border-border bg-surface px-2 py-1 text-xs text-foreground opacity-0 transition-opacity group-hover/icon:opacity-100 group-focus-visible/icon:opacity-100"
      >
        {label}
      </span>
    </a>
  );
}
