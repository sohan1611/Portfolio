"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Copy } from "lucide-react";
import { portfolioData, siteCopy } from "@/data/portfolio";

export function CopyEmailButton() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const attempt = useRef(0);

  useEffect(() => () => {
    attempt.current += 1;
    clearTimeout(resetTimer.current);
  }, []);

  async function handleCopy() {
    const currentAttempt = ++attempt.current;
    clearTimeout(resetTimer.current);

    let result: "copied" | "failed";
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API is unavailable");
      }
      await navigator.clipboard.writeText(portfolioData.personal.email);
      result = "copied";
    } catch {
      result = "failed";
    }

    if (currentAttempt !== attempt.current) return;
    setCopyState(result);
    resetTimer.current = setTimeout(() => setCopyState("idle"), result === "copied" ? 2000 : 4000);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-11 w-fit items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-1"
      >
        {copyState === "copied" ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> :
          copyState === "failed" ? <AlertCircle className="h-4 w-4" aria-hidden="true" /> :
            <Copy className="h-4 w-4" aria-hidden="true" />}
        {copyState === "copied" ? siteCopy.copied : copyState === "failed" ? siteCopy.copyFailed : siteCopy.copyEmail}
      </button>
      <span className={copyState === "failed" ? "basis-full break-words text-sm text-muted-foreground" : "sr-only"} role="status" aria-live="polite">
        {copyState === "copied" && siteCopy.copied}
        {copyState === "failed" && (
          <>{siteCopy.copyFallback} <span className="select-all">{portfolioData.personal.email}</span></>
        )}
      </span>
    </>
  );
}
