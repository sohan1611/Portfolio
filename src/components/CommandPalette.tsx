"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { aboutLink, certificationsLink, navigation, portfolioData, projectsLink, publicationsLink, resumeLink, siteCopy } from "@/data/portfolio";
import { lockBodyScroll, OPEN_COMMAND_PALETTE, openCommandPalette } from "@/lib/site-interactions";

const groups = siteCopy.searchGroups;
const [pagesGroup, projectsGroup, certificationsGroup, publicationsGroup, skillsGroup, actionsGroup] = groups;
const { achievements, personal, projects, publications, skillGroups } = portfolioData;
const suggestions = [projectsLink, aboutLink, resumeLink];
const focusables = "input, button:not([disabled])";

type CommandGroup = (typeof groups)[number];
type CommandEntry = {
  id: string;
  name: string;
  group: CommandGroup;
  description?: string;
  label?: string;
  keywords?: string[];
  action: "route" | "navigate" | "external" | "copy";
  href?: string;
};

const uniqueSkills = [...new Set(Object.values(skillGroups).flat())];

const entries: CommandEntry[] = [
  ...navigation.map((page): CommandEntry => ({
    id: `page-${page.name}`,
    name: page.name,
    href: page.href,
    description: page.description,
    group: pagesGroup,
    action: "route",
  })),
  ...projects.map((project): CommandEntry => ({
    id: `project-${project.slug}`,
    name: project.title,
    href: `/projects/${project.slug}/`,
    group: projectsGroup,
    action: "route",
    description: project.tagline,
    label: siteCopy.project,
    keywords: [
      project.tagline,
      project.summary,
      ...project.technologies,
      ...project.domains,
      project.maturity,
      ...(project.team ? [project.team] : []),
      ...(project.event ? [project.event] : []),
    ],
  })),
  ...achievements.map((achievement): CommandEntry => ({
    id: `certificate-${encodeURIComponent(achievement.title)}`,
    name: achievement.title,
    href: certificationsLink.href,
    group: certificationsGroup,
    action: "route",
    description: achievement.issuer,
    label: siteCopy.certificate,
    keywords: [achievement.issuer],
  })),
  ...publications.map((publication): CommandEntry => ({
    id: `publication-${publication.slug}`,
    name: publication.title,
    href: `${publicationsLink.href}#publication-${publication.slug}`,
    group: publicationsGroup,
    action: "route",
    description: publication.summary,
    label: publication.type,
    keywords: [publication.type, publication.summary, ...publication.topics, ...(publication.authors ?? [])],
  })),
  ...uniqueSkills.map((skill): CommandEntry => ({
    id: `skill-${encodeURIComponent(skill)}`,
    name: skill,
    href: `${aboutLink.href}#skills`,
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
    .filter((result) => result.entries.length > 0 || result.group === publicationsGroup);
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
      if (!isOpen && document.documentElement.dataset.intro !== "play") openPalette();
    }

    function handleShortcut(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || document.querySelector("[data-document-dialog]")) return;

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
        if (document.documentElement.dataset.intro === "play") return;
        if (isOpen) inputRef.current?.focus();
        else openCommandPalette();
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

    const unlock = lockBodyScroll();
    inputRef.current?.focus({ preventScroll: true });
    return unlock;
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
        <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[8dvh] sm:pt-[12dvh]">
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
            className="relative flex max-h-[85dvh] w-full min-w-0 max-w-[680px] flex-col overflow-hidden rounded-md border border-border bg-surface shadow-2xl"
          >
            <div className="px-4 pt-2 pb-3">
              <div className="search-field">
                <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <input
                  ref={inputRef}
                  role="combobox"
                  aria-label={siteCopy.siteSearch}
                  aria-expanded={visible.length > 0}
                  aria-controls={listId}
                  aria-activedescendant={activeId}
                  aria-autocomplete="list"
                  placeholder={siteCopy.searchPlaceholder}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleInputKeys}
                />
                <kbd aria-hidden="true" className="font-mono text-xs">{siteCopy.escape}</kbd>
              </div>
            </div>
            <div className="min-h-0 overflow-y-auto overscroll-contain">
              <div
                id={listId}
                role="listbox"
                aria-label={siteCopy.searchResults}
                className="px-3 pb-2"
              >
                {results.map(({ group, entries }) => (
                  <div key={group} role="group" aria-label={group}>
                    <p aria-hidden="true" className="px-2 pb-1 pt-2 text-sm font-bold">{group}</p>
                    {entries.length === 0 && <p className="px-2 py-1 text-sm text-muted-foreground">{siteCopy.noMatchingPublications}</p>}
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
                          className={`grid min-h-11 cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-l-[3px] px-2 py-1.5 text-sm ${selected ? "border-accent bg-hover" : "border-transparent"}`}
                        >
                          <div>
                            <p className="font-bold text-primary">{entry.name}</p>
                            {entry.description && <p className="text-xs text-muted-foreground">{entry.description}</p>}
                          </div>
                          {entry.label && <span className="text-xs text-muted-foreground">{entry.label}</span>}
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
                        className="action-primary"
                      >
                        {page.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border px-4 py-2 font-mono text-[11px] text-muted-foreground">
              {siteCopy.paletteInstructions.map((hint) => <span key={hint}>{hint}</span>)}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
