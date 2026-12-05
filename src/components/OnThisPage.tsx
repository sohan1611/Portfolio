"use client";

import { useEffect, useState } from "react";
import { portfolioData, siteCopy } from "@/data/portfolio";

export type PageAnchor = { id: string; label: string };

export function OnThisPage({ sections }: { sections: PageAnchor[] }) {
  const [current, setCurrent] = useState(sections[0]?.id);

  useEffect(() => {
    const elements = sections
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    let observer: IntersectionObserver | undefined;
    let marker = 0;

    function update() {
      const active = elements.findLast((element) => element.getBoundingClientRect().top <= marker);
      setCurrent((active ?? elements[0]).id);
    }

    function observeSections() {
      observer?.disconnect();
      marker = Math.min(180, Math.round(window.innerHeight * 0.25));
      const bottomInset = window.innerHeight - marker;
      observer = new IntersectionObserver(update, { rootMargin: `0px 0px -${bottomInset}px 0px` });
      elements.forEach((element) => observer?.observe(element));
      update();
    }

    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  }, [sections]);

  return (
    <aside className="sticky top-12 hidden min-h-[calc(100dvh-10rem)] flex-col justify-between gap-8 border-l border-border pl-5 xl:flex">
      <nav aria-label={siteCopy.onThisPage}>
        <p className="mb-2 text-sm font-bold">{siteCopy.onThisPage}</p>
        <ul>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={current === id ? "location" : undefined}
                onClick={() => setCurrent(id)}
                className="flex min-h-11 items-center rounded-sm text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline aria-[current=location]:font-bold aria-[current=location]:text-primary"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {/* The year is fixed at build time, like the old site footer; a visitor in a later year
          keeps the built text instead of a hydration mismatch. */}
      <p className="text-xs leading-relaxed text-muted-foreground" suppressHydrationWarning>
        © {new Date().getFullYear()} {portfolioData.personal.name}. {siteCopy.rightsReserved}
      </p>
    </aside>
  );
}
