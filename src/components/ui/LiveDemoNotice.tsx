import { ExternalLink, Info } from "lucide-react";

import { portfolioData } from "@/data/portfolio";

// Temporary notice for the Vercel-hosted live demos that are paused. Its copy lives in
// `portfolioData.liveDemoNotice`; removing that block from portfolio.ts hides it everywhere.
export function LiveDemoNotice({ className = "" }: { className?: string }) {
  const notice = portfolioData.liveDemoNotice;

  if (!notice) {
    return null;
  }

  return (
    <div
      role="note"
      className={`flex gap-3 rounded-lg border border-border/70 bg-background/40 p-4 sm:p-5 ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" aria-hidden="true" />
      <div className="space-y-1.5">
        <p className="text-sm font-display font-semibold text-foreground">{notice.heading}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">{notice.message}</p>
        <a
          href={portfolioData.personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded text-sm font-display font-medium text-primary transition-all duration-200 hover:-translate-y-0.5 hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          {notice.linkLabel}
          <ExternalLink className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
