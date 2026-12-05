"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowLeft } from "lucide-react";
import { navigation, siteCopy } from "@/data/portfolio";

const workPath = navigation[0].href;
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
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded text-sm font-medium text-muted-foreground hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-1"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      {siteCopy.backToWork}
    </Link>
  );
}
