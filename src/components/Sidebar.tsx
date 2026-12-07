"use client";

import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from "react";
import { Clock, FileText, Home, LayoutGrid, Mail, Menu, Search, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeLink, navigation, portfolioData, siteCopy } from "@/data/portfolio";
import { focusableSelector, lockBodyScroll, OPEN_COMMAND_PALETTE, openCommandPalette, trapTab } from "@/lib/site-interactions";
import { CertificateIcon } from "./ui/CertificateIcon";
import { SiteLogo } from "./ui/SiteLogo";

const icons = { home: Home, user: User, clock: Clock, grid: LayoutGrid, file: FileText, certificate: CertificateIcon, mail: Mail };
const groups = [navigation.slice(0, 3), navigation.slice(3, 6), navigation.slice(6)];
const nestedSections = new Set(["/projects", "/publications", "/certifications"]);
const normalize = (pathname: string) => pathname.replace(/\/+$/, "") || "/";
const subscribeToShortcut = () => () => {};
const serverShortcut = () => siteCopy.shortcut;
const browserShortcut = () => /Mac|iPhone|iPad/.test(window.navigator.platform) ? siteCopy.macShortcut : siteCopy.shortcut;

function SidebarContent({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const shortcut = useSyncExternalStore(subscribeToShortcut, browserShortcut, serverShortcut);
  const { personal } = portfolioData;

  return (
    <>
      <div>
        <Link href={homeLink.href} onClick={onNavigate} className="flex min-h-11 w-fit items-center gap-2.5 rounded-sm text-xl font-bold tracking-tight">
          <SiteLogo /> {personal.name}
        </Link>
        <p className="mt-2 max-w-44 text-sm text-muted-foreground">{siteCopy.sidebarTagline}</p>
        <button type="button" className="search-field mt-3 w-full text-left hover:text-foreground" onClick={openCommandPalette} aria-keyshortcuts="Control+k Meta+k">
          <Search size={17} strokeWidth={1.5} aria-hidden="true" />
          <span className="flex-1">{siteCopy.searchAnything}</span>
          <kbd aria-hidden="true" className="font-mono text-[11px]">{shortcut}</kbd>
        </button>
        <nav aria-label={siteCopy.siteNavigation} className="mt-7 space-y-3">
          {groups.map((group) => (
            <ul key={group[0].href} className="space-y-0.5 border-t border-border pt-3 first:border-0 first:pt-0">
              {group.map(({ href, name, icon }) => {
                const target = normalize(href);
                const active = pathname === target || (nestedSections.has(target) && pathname.startsWith(`${target}/`));
                const Icon = icons[icon];
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex min-h-11 items-center gap-2.5 rounded-md px-3 text-[15px] transition-colors duration-150 hover:bg-hover ${active ? "bg-hover font-bold text-primary before:absolute before:inset-y-1.5 before:left-0 before:w-[3px] before:rounded-full before:bg-accent" : "text-foreground"}`}
                    >
                      <Icon className="size-[18px] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      {name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ))}
        </nav>
      </div>
      <div className="mt-auto pt-6">
        <div className="flex items-center gap-2 border-t border-border pt-1">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="action-primary" onClick={onNavigate}>{siteCopy.github}</a>
          <span aria-hidden="true" className="text-sm text-muted-foreground">/</span>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="action-primary" onClick={onNavigate}>{siteCopy.linkedIn}</a>
        </div>
      </div>
    </>
  );
}

export function Sidebar() {
  const pathname = normalize(usePathname());
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    toggle.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    const unlock = lockBodyScroll();
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) closeMenu();
    };

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      } else if (drawer.current && toggle.current) {
        trapTab(event, [toggle.current, ...drawer.current.querySelectorAll<HTMLElement>(focusableSelector)]);
      }
    }

    drawer.current?.querySelector<HTMLElement>("a")?.focus();
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE, closeMenu, true);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      unlock();
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE, closeMenu, true);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [closeMenu, open]);

  return (
    <>
      <aside className="site-shell fixed inset-y-0 left-0 z-30 hidden w-[246px] flex-col overflow-y-auto border-r border-border bg-surface px-5 py-6 lg:flex">
        <SidebarContent pathname={pathname} />
      </aside>
      <div
        className="site-shell sticky top-0 z-40 lg:hidden"
        role={open ? "dialog" : undefined}
        aria-modal={open || undefined}
        aria-label={open ? siteCopy.siteNavigation : undefined}
      >
        <header className="flex h-14 items-center justify-between border-b border-border bg-surface px-4">
          <Link href={homeLink.href} className="flex min-h-11 items-center gap-2 rounded-sm font-bold" onClick={open ? closeMenu : undefined} tabIndex={open ? -1 : undefined}>
            <SiteLogo size="sm" /> {siteCopy.mobileWordmark}
          </Link>
          <div className="flex">
            <button type="button" className="grid size-11 place-items-center rounded-sm" aria-label={siteCopy.search} onClick={openCommandPalette} tabIndex={open ? -1 : undefined}>
              <Search size={19} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              ref={toggle}
              type="button"
              className="grid size-11 place-items-center rounded-sm text-primary"
              aria-label={open ? siteCopy.closeMenu : siteCopy.openMenu}
              aria-expanded={open}
              aria-controls={open ? "mobile-navigation" : undefined}
              onClick={open ? closeMenu : () => setOpen(true)}
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </header>
        {open && (
          <div className="fixed inset-x-0 top-14 bottom-0 overflow-y-auto overscroll-contain bg-surface px-5" onClick={closeMenu}>
            <div
              ref={drawer}
              id="mobile-navigation"
              className="mx-auto flex min-h-full max-w-lg flex-col py-5"
              onClick={(event) => {
                if (event.target !== event.currentTarget) event.stopPropagation();
              }}
            >
              <SidebarContent pathname={pathname} onNavigate={closeMenu} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
