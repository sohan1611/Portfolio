"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeLink, navigation, portfolioData, siteCopy } from "@/data/portfolio";
import { OPEN_COMMAND_PALETTE, SearchButton } from "./ui/SearchButton";

const mobileLinks = [homeLink, ...navigation];

function normalizePath(path: string) {
  return path.replace(/\/$/, "") || "/";
}

function isCurrent(path: string, href: string) {
  const target = normalizePath(href);
  return path === target || (href === navigation[0].href && path.startsWith(`${target}/`));
}

export function Navbar() {
  const pathname = normalizePath(usePathname());
  const [isOpen, setIsOpen] = React.useState(false);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const drawerRef = React.useRef<HTMLDivElement>(null);

  const closeMenu = React.useCallback(() => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const drawerFocusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        )
      );
      const focusableElements = menuButtonRef.current
        ? [menuButtonRef.current, ...drawerFocusables]
        : drawerFocusables;
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) return;

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE, closeMenu, true);
    drawerRef.current?.querySelector<HTMLElement>("a")?.focus();

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE, closeMenu, true);
    };
  }, [closeMenu, isOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-3 px-4 md:px-6">
          <Link href={homeLink.href} className="rounded font-display text-sm font-bold tracking-tight text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-1">
            {portfolioData.personal.name}
          </Link>
          <nav aria-label={siteCopy.primaryNavigation} className="hidden items-center gap-4 md:flex lg:gap-6">
            {navigation.map((link) => {
              const active = isCurrent(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded font-display text-sm font-medium underline-offset-8 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 ${active ? "text-foreground underline" : "text-muted-foreground"}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <SearchButton inHeader />
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded focus-visible:outline-none focus-visible:ring-1 md:hidden"
              aria-label={isOpen ? siteCopy.closeMenu : siteCopy.openMenu}
              aria-expanded={isOpen}
              aria-controls={isOpen ? "mobile-navigation" : undefined}
              onClick={() => (isOpen ? closeMenu() : setIsOpen(true))}
            >
              {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      {isOpen && (
          <div
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-background/95 p-4 md:hidden"
            onClick={closeMenu}
          >
            <div
              ref={drawerRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label={siteCopy.siteNavigation}
              className="glass-surface mx-auto max-w-md rounded-lg border border-border p-2"
              onClick={(event) => event.stopPropagation()}
            >
              <nav className="flex flex-col">
                {mobileLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                    className="flex min-h-11 items-center rounded px-4 font-display text-lg font-medium text-foreground underline-offset-4 transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-1 aria-[current=page]:underline"
                    onClick={closeMenu}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
      )}
    </>
  );
}
