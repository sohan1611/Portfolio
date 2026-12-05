import { Info } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function LiveDemoNotice() {
  const notice = portfolioData.liveDemoNotice;
  if (!notice) return null;

  return (
    <aside role="note" className="flex gap-3 rounded border border-border bg-surface px-4 pt-4 pb-1.5">
      <Info size={17} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
      <div>
        <p className="font-bold">{notice.heading}</p>
        <p className="text-sm text-muted-foreground">{notice.message}</p>
        <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="action-primary">{notice.linkLabel}</a>
      </div>
    </aside>
  );
}
