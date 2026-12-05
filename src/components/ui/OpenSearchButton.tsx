"use client";

import { siteCopy } from "@/data/portfolio";
import { openCommandPalette } from "@/lib/site-interactions";

export function OpenSearchButton() {
  return <button type="button" className="action-secondary" onClick={openCommandPalette}>{siteCopy.searchTheSite}</button>;
}
