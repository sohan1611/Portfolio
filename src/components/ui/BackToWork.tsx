"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ChevronLeft } from "lucide-react";
import { projectsLink, siteCopy } from "@/data/portfolio";

const workPath = projectsLink.href;
const subscribe = () => () => {};

function readWorkHref() {
  try {
    const query = window.sessionStorage.getItem("work-filters");
    if (query?.startsWith("?")) return `${workPath}${query}`;
  } catch {
    // The unfiltered catalogue remains available when storage is unavailable.
  }
  return workPath;
}

export function BackToWork() {
  const href = useSyncExternalStore(subscribe, readWorkHref, () => workPath);

  return (
    <Link href={href} className="action-primary">
      <ChevronLeft size={16} aria-hidden="true" />
      {siteCopy.allProjects}
    </Link>
  );
}
