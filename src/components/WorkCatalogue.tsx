"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { portfolioData, projectTabs, projectsLink, siteCopy, type Project } from "@/data/portfolio";
import { FilterTabs, SearchField } from "@/components/ui/PageFilters";
import { LiveDemoNotice } from "@/components/ui/LiveDemoNotice";
import { DemoLabel } from "@/components/ui/DemoLabel";
import { MaturityLabel } from "@/components/ui/MaturityLabel";
import { ProjectCover } from "@/components/ui/ProjectCover";

const SEARCH_CHANGE = "work-filter-change";
type Tab = (typeof projectTabs)[number]["key"];
type View = "list" | "gallery";

function readFilters(search: string) {
  const params = new URLSearchParams(search);
  const tab = projectTabs.find((option) => option.key === params.get("tab"))?.key ?? "";
  const query = params.get("q") ?? "";
  const view: View = params.get("view") === "gallery" ? "gallery" : "list";
  return { tab, query, view };
}

function filterParams({ tab, query, view }: ReturnType<typeof readFilters>) {
  const params = new URLSearchParams();
  if (tab) params.set("tab", tab);
  if (query) params.set("q", query);
  if (view === "gallery") params.set("view", view);
  return params;
}

function matchesProject(project: Project, tab: Tab, query: string) {
  if (tab === "team" && !project.team) return false;
  if (tab === "solo" && project.team) return false;
  const domain = projectTabs.slice(1, 4).find((option) => option.key === tab)?.label;
  if (domain && !project.domains.some((value) => value === domain)) return false;

  return [
    project.title,
    project.tagline,
    project.summary,
    ...project.technologies,
    ...project.domains,
    project.problemStatement,
    project.solution,
  ].some((value) => value.toLowerCase().includes(query));
}

function subscribeToSearch(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(SEARCH_CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(SEARCH_CHANGE, onChange);
  };
}

const getSearch = () => window.location.search;
const getServerSearch = () => "";

function storeWorkFilters(params: URLSearchParams) {
  try {
    const query = params.toString();
    window.sessionStorage.setItem("work-filters", query ? `?${query}` : "");
  } catch {
    // The catalogue URL also works when session storage is unavailable.
  }
}

function updateFilters(changes: Partial<ReturnType<typeof readFilters>>) {
  const url = new URL(window.location.href);
  const next = filterParams({ ...readFilters(url.search), ...changes });
  for (const key of ["tab", "q", "view"]) url.searchParams.delete(key);
  for (const [key, value] of next) url.searchParams.set(key, value);
  window.history.replaceState(null, "", url);
  storeWorkFilters(next);
  window.dispatchEvent(new Event(SEARCH_CHANGE));
}

function ProjectRows({ projects }: { projects: Project[] }) {
  return (
    <div role="table" aria-label={projectsLink.name}>
      <div role="row" className="sr-only border-b border-border font-mono text-xs text-muted-foreground uppercase md:not-sr-only md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,0.8fr)_minmax(0,1fr)] md:gap-4 md:pb-2">
        <span role="columnheader">{siteCopy.project}</span>
        <span role="columnheader">{siteCopy.maturity}</span>
        <span role="columnheader">{siteCopy.demo}</span>
      </div>
      {projects.map((project) => (
        <div key={project.slug} role="row" className="grid items-start gap-y-1 border-b border-border py-2 md:grid-cols-[minmax(0,2fr)_minmax(0,0.8fr)_minmax(0,1fr)] md:gap-x-4">
          <div role="cell">
            <Link href={`/projects/${project.slug}/`} className="row-link inline-flex min-h-11 items-center text-xl">{project.title}</Link>
            <p className="text-sm text-muted-foreground">{project.tagline}{project.team && siteCopy.teamSuffix}</p>
          </div>
          <span role="cell" className="text-sm md:pt-2"><MaturityLabel maturity={project.maturity} /></span>
          <span role="cell" className="text-sm md:pt-2">
            <DemoLabel demo={project.demo}>
              {project.demo === "Temporarily unavailable" ? portfolioData.liveDemoNotice.pausedLabel : project.demo}
            </DemoLabel>
          </span>
        </div>
      ))}
    </div>
  );
}

export function WorkCatalogue() {
  const search = useSyncExternalStore(subscribeToSearch, getSearch, getServerSearch);
  const { tab, query, view } = readFilters(search);
  const results = portfolioData.projects.filter((project) => matchesProject(project, tab, query.trim().toLowerCase()));

  useEffect(() => {
    storeWorkFilters(filterParams(readFilters(window.location.search)));
  }, [search]);

  return (
    <div className="mt-5 min-w-0 space-y-5">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
        <div className="min-w-0 flex-1 basis-64">
          <SearchField label={siteCopy.workSearch} value={query} onChange={(query) => updateFilters({ query })} />
        </div>
        <div className="flex flex-wrap items-center gap-x-3 text-sm">
          <span role="status" className="text-muted-foreground">{siteCopy.resultsCount(results.length)}</span>
          <span aria-hidden="true" className="text-muted-foreground">/</span>
          <div role="group" aria-label={siteCopy.workView} className="flex items-center gap-2">
            {([["list", siteCopy.listView], ["gallery", siteCopy.galleryView]] as const).map(([key, label], index) => (
              <div key={key} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true" className="text-muted-foreground">|</span>}
                <button
                  type="button"
                  aria-pressed={view === key}
                  onClick={() => updateFilters({ view: key })}
                  className="min-h-11 px-1 text-muted-foreground underline-offset-4 hover:text-primary aria-pressed:font-bold aria-pressed:text-primary aria-pressed:underline"
                >
                  {label}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <FilterTabs label={siteCopy.workFilters} options={projectTabs} value={tab} onChange={(tab) => updateFilters({ tab })} />
      {results.some((project) => project.demo === "Temporarily unavailable") && <LiveDemoNotice />}
      {results.length === 0 ? (
        <div className="rounded border border-border bg-surface p-4">
          <p>{siteCopy.emptyWork}</p>
          <button type="button" className="action-primary" onClick={() => updateFilters({ tab: "", query: "" })}>{siteCopy.clearFilters}</button>
        </div>
      ) : view === "gallery" ? (
        <ul className="grid gap-x-5 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
          {results.map((project) => (
            <li key={project.slug} className="min-w-0">
              <Link href={`/projects/${project.slug}/`} className="group block rounded-sm">
                <ProjectCover project={project} eager={false} />
                <p className="mt-2 text-xl font-bold text-primary underline-offset-4 underline decoration-transparent transition-[text-decoration-color] duration-200 group-hover:decoration-current">{project.title}</p>
                <p className="text-sm text-muted-foreground">{project.tagline}{project.team && siteCopy.teamSuffix}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : <ProjectRows projects={results} />}
    </div>
  );
}
