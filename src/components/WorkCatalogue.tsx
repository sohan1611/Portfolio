"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { LiveDemoNotice } from "@/components/ui/LiveDemoNotice";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { portfolioData, projectDomains, projectMaturities, siteCopy, type Project } from "@/data/portfolio";

const SEARCH_CHANGE = "work-filter-change";
const { projects } = portfolioData;

const groups = [
  { key: "domain", label: siteCopy.domain, options: projectDomains },
  { key: "type", label: siteCopy.type, options: siteCopy.projectTypes },
  {
    key: "maturity",
    label: siteCopy.maturity,
    options: projectMaturities.filter((maturity) => projects.some((project) => project.maturity === maturity)),
  },
] as const;

type FilterKey = (typeof groups)[number]["key"];

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function readFilters(search: string) {
  const params = new URLSearchParams(search);
  const filters = new URLSearchParams();

  for (const { key, options } of groups) {
    const requested = params.get(key)?.split(",") ?? [];
    const selected = options.map(slug).filter((option) => requested.includes(option));
    if (selected.length) filters.set(key, selected.join(","));
  }

  return filters;
}

function getValues(filters: URLSearchParams, key: FilterKey) {
  return filters.get(key)?.split(",") ?? [];
}

function filterQuery(filters: URLSearchParams) {
  return filters.toString().replace(/%2C/g, ",");
}

function matchesProject(project: Project, filters: URLSearchParams) {
  const domains = getValues(filters, "domain");
  const types = getValues(filters, "type");
  const maturities = getValues(filters, "maturity");

  return (
    (domains.length === 0 || project.domains.some((domain) => domains.includes(slug(domain)))) &&
    (types.length === 0 ||
      (Boolean(project.event) && types.includes("hackathon")) ||
      (Boolean(project.team) && types.includes("team")) ||
      (!project.team && types.includes("solo"))) &&
    (maturities.length === 0 || maturities.includes(slug(project.maturity)))
  );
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

export function WorkCatalogue() {
  const search = useSyncExternalStore(subscribeToSearch, getSearch, getServerSearch);
  const [pending, setPending] = useState<{ from: string; to: string }>();
  if (pending && pending.from !== search) setPending(undefined);

  const filterSearch = pending?.from === search ? pending.to : filterQuery(readFilters(search));
  const filters = new URLSearchParams(filterSearch);
  const results = projects.filter((project) => matchesProject(project, filters));

  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.search !== search) return;

    if (pending?.from === search) {
      for (const { key } of groups) {
        url.searchParams.delete(key);
      }
      const searchParts = [url.searchParams.toString(), filterSearch].filter(Boolean);
      const nextSearch = searchParts.length ? `?${searchParts.join("&")}` : "";
      if (window.location.search !== nextSearch) {
        window.history.replaceState(null, "", `${url.pathname}${nextSearch}${url.hash}`);
        window.dispatchEvent(new Event(SEARCH_CHANGE));
      }
    }

    try {
      window.sessionStorage.setItem("work-filters", filterSearch ? `?${filterSearch}` : "");
    } catch {
      // The query remains usable when storage is unavailable.
    }
  }, [filterSearch, pending, search]);

  function toggleFilter(key: FilterKey, option: string) {
    const values = getValues(filters, key);
    const next = values.includes(option) ? values.filter((value) => value !== option) : [...values, option];
    if (next.length) filters.set(key, next.join(","));
    else filters.delete(key);
    setPending({ from: search, to: filterQuery(readFilters(filters.toString())) });
  }

  function clearFilters() {
    setPending({ from: search, to: "" });
  }

  const clearClass = "w-fit rounded text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-1";

  return (
    <div className="space-y-6">
      <div aria-label={siteCopy.workFilters} role="group" className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          {groups.map(({ key, label, options }) => (
            <fieldset key={key} className="min-w-0">
              <legend className="mb-2 text-sm font-medium text-muted-foreground">{label}</legend>
              <div className="flex flex-wrap gap-2">
                {options.map((label) => {
                  const option = slug(label);
                  const pressed = getValues(filters, key).includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => toggleFilter(key, option)}
                      className={`min-h-9 rounded-md border px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-1 ${pressed ? "border-primary/60 bg-primary/10 font-semibold text-foreground" : "border-border text-muted-foreground hover:bg-muted"}`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
        <button type="button" onClick={clearFilters} className={clearClass}>{siteCopy.clearFilters}</button>
      </div>

      <p aria-live="polite" className="text-sm text-muted-foreground">{siteCopy.resultsCount(results.length, projects.length)}</p>
      {results.some((project) => project.demo === "Temporarily unavailable") && <LiveDemoNotice />}
      {results.length > 0 ? (
        <section aria-label={siteCopy.searchGroups[1]} className="grid gap-4 md:grid-cols-2">
          <h2 className="sr-only">{siteCopy.searchGroups[1]}</h2>
          {results.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </section>
      ) : (
        <div className="space-y-3 rounded-xl border border-border p-6">
          <p className="text-muted-foreground">{siteCopy.emptyWork}</p>
          <button type="button" onClick={clearFilters} className={clearClass}>{siteCopy.clearFilters}</button>
        </div>
      )}
    </div>
  );
}
