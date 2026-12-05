"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { homeLink, navigation, portfolioData, siteCopy } from "@/data/portfolio";
import { OPEN_COMMAND_PALETTE } from "./ui/SearchButton";

const groups = siteCopy.searchGroups;
const [pagesGroup, projectsGroup, credentialsGroup, skillsGroup, actionsGroup] = groups;
const [work, about, credentials, resume] = navigation;
const { achievements, personal, projects, skills } = portfolioData;
const suggestions = [work, about, resume];
const focusables = "input, button:not([disabled])";

type CommandGroup = (typeof groups)[number];
type CommandEntry = {
  id: string;
  name: string;
  group: CommandGroup;
  description?: string;
  keywords?: string[];
  action: "route" | "navigate" | "external" | "copy";
  href?: string;
};

const uniqueSkills = Array.from(
  new Map(Object.values(skills).flat().map((skill) => [skill.toLowerCase(), skill])).values()
);

const entries: CommandEntry[] = [
  ...[homeLink, ...navigation].map((page): CommandEntry => ({
    id: `page-${page.name}`,
    name: page.name,
    href: page.href,
    description: "description" in page ? page.description : undefined,
    group: pagesGroup,
    action: "route",
  })),
  ...projects.map((project): CommandEntry => ({
    id: `project-${project.slug}`,
    name: project.title,
    href: `/projects/${project.slug}/`,
    group: projectsGroup,
    action: "route",
    description: project.summary,
    keywords: [
      ...project.technologies,
      ...project.domains,
      project.maturity,
      ...(project.team ? [project.team] : []),
      ...(project.event ? [project.event] : []),
    ],
  })),
  ...achievements.map((achievement): CommandEntry => ({
    id: `credential-${encodeURIComponent(achievement.title)}`,
    name: achievement.title,
    href: credentials.href,
    group: credentialsGroup,
    action: "route",
    description: achievement.issuer,
    keywords: [achievement.issuer],
  })),
  ...uniqueSkills.map((skill): CommandEntry => ({
    id: `skill-${encodeURIComponent(skill)}`,
    name: skill,
    href: `${about.href}#skills`,
    group: skillsGroup,
    action: "route",
  })),
  { id: "download-resume", name: siteCopy.downloadResumeAction, href: personal.resumeUrl, group: actionsGroup, action: "navigate" },
  { id: "send-email", name: siteCopy.emailAction, href: `mailto:${personal.email}`, group: actionsGroup, action: "navigate" },
  { id: "copy-email", name: siteCopy.copyEmailAction, group: actionsGroup, action: "copy" },
  { id: "github", name: siteCopy.githubAction, href: personal.github, group: actionsGroup, action: "external" },
  { id: "linkedin", name: siteCopy.linkedinAction, href: personal.linkedin, group: actionsGroup, action: "external" },
];

function rank(entry: CommandEntry, query: string) {
  const name = entry.name.toLowerCase();
  if (name === query) return 0;
  if (name.startsWith(query)) return 1;
  if (name.includes(query)) return 2;
  if (entry.keywords?.some((keyword) => keyword.toLowerCase().includes(query))) return 3;
  return Infinity;
}

function getResults(query: string) {
  const search = query.trim().toLowerCase();
  const visibleGroups = search ? groups : [pagesGroup, actionsGroup];

  return visibleGroups
    .map((group) => ({
      group,
      entries: entries
        .filter((entry) => entry.group === group)
        .map((entry) => ({ entry, rank: search ? rank(entry, search) : 0 }))
        .filter((result) => Number.isFinite(result.rank))
        .sort((a, b) => a.rank - b.rank)
        .map((result) => result.entry),
    }))
    .filter((result) => result.entries.length > 0);
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const previousFocusRef = React.useRef<HTMLElement | null>(null);
  const listId = React.useId();

  const results = getResults(query);
  const visible = results.flatMap(({ entries }) => entries);
  const active = visible[activeIndex];
  const activeId = active ? `${listId}-${active.id}` : undefined;

  const openPalette = React.useCallback(() => {
    const previous = document.activeElement;
    previousFocusRef.current = previous instanceof HTMLElement ? previous : null;
    setQuery("");
    setActiveIndex(0);
    setIsOpen(true);
  }, []);

  const closePalette = React.useCallback(() => {
    setIsOpen(false);
    const previous = previousFocusRef.current;
    if (previous?.isConnected) previous.focus({ preventScroll: true });
    previousFocusRef.current = null;
  }, []);

  React.useEffect(() => {
    function handleOpen() {
      if (!isOpen) openPalette();
    }

    function handleShortcut(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing) return;

      if (event.key === "Escape" && isOpen) {
        event.preventDefault();
        closePalette();
        return;
      }

      const commandKey = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      const target = event.target;
      const isEditing = target instanceof HTMLElement &&
        (target.isContentEditable || Boolean(target.closest("input, textarea")));
      const slashKey = event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !isEditing;

      if (commandKey || slashKey) {
        event.preventDefault();
        if (isOpen) inputRef.current?.focus();
        else window.dispatchEvent(new CustomEvent(OPEN_COMMAND_PALETTE));
      }
    }

    window.addEventListener(OPEN_COMMAND_PALETTE, handleOpen);
    document.addEventListener("keydown", handleShortcut);
    return () => {
      window.removeEventListener(OPEN_COMMAND_PALETTE, handleOpen);
      document.removeEventListener("keydown", handleShortcut);
    };
  }, [closePalette, isOpen, openPalette]);

  React.useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  React.useEffect(() => {
    if (isOpen && activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId, isOpen]);

  function activate(entry: CommandEntry) {
    closePalette();
    if (entry.action === "copy") {
      void navigator.clipboard?.writeText(personal.email).catch(() => {});
    } else if (entry.href) {
      if (entry.action === "external") window.open(entry.href, "_blank", "noopener,noreferrer");
      else if (entry.action === "navigate") window.location.assign(entry.href);
      else router.push(entry.href);
    }
  }

  function handleInputKeys(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || visible.length === 0) return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (index + direction + visible.length) % visible.length);
    } else if (event.key === "Enter" && active) {
      event.preventDefault();
      activate(active);
    }
  }

  function trapTab(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !panelRef.current) return;
    const elements = panelRef.current.querySelectorAll<HTMLElement>(focusables);
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const collapsed = prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 };
  const expanded = prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12dvh] sm:pt-[18dvh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80"
            onClick={closePalette}
          />
          <motion.div
            initial={collapsed}
            animate={expanded}
            exit={collapsed}
            transition={{ duration: 0.15 }}
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={siteCopy.siteSearch}
            onKeyDown={trapTab}
            className="relative w-full min-w-0 max-w-lg overflow-hidden rounded-xl border border-border bg-muted shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                ref={inputRef}
                role="combobox"
                aria-label={siteCopy.siteSearch}
                aria-expanded={visible.length > 0}
                aria-controls={listId}
                aria-activedescendant={activeId}
                aria-autocomplete="list"
                className="h-12 w-full min-w-0 bg-transparent py-3 text-base outline-none placeholder:text-muted-foreground sm:text-sm"
                placeholder={siteCopy.searchPlaceholder}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeys}
              />
            </div>
            <div
              id={listId}
              role="listbox"
              aria-label={siteCopy.searchResults}
              hidden={visible.length === 0}
              className="max-h-[min(56dvh,24rem)] overflow-y-auto overscroll-contain p-2"
            >
              {results.map(({ group, entries }) => (
                <div key={group} role="group" aria-label={group}>
                  <p aria-hidden="true" className="px-2 pb-1 pt-2 text-xs font-semibold tracking-wide text-muted-foreground">{group}</p>
                  {entries.map((entry) => {
                    const id = `${listId}-${entry.id}`;
                    const selected = id === activeId;
                    return (
                      <div
                        key={entry.id}
                        id={id}
                        role="option"
                        aria-selected={selected}
                        onMouseMove={() => setActiveIndex(visible.indexOf(entry))}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => activate(entry)}
                        className={`cursor-pointer space-y-1 rounded-md border px-2 py-2 text-sm ${selected ? "border-border bg-background/70" : "border-transparent"}`}
                      >
                        <p className="font-medium text-foreground">{entry.name}</p>
                        {entry.description && <p className="text-xs text-muted-foreground">{entry.description}</p>}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            {visible.length === 0 && (
              <div className="space-y-3 p-4">
                <p role="status" className="break-words text-sm text-muted-foreground">{siteCopy.noSearchResults(query)}</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((page) => (
                    <button
                      key={page.href}
                      type="button"
                      onClick={() => {
                        closePalette();
                        router.push(page.href);
                      }}
                      className="min-h-9 rounded-md border border-border px-3 text-sm hover:bg-background/70 focus-visible:outline-none focus-visible:ring-1"
                    >
                      {page.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
