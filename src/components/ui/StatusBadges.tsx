import { portfolioData, type DemoAvailability, type ProjectMaturity } from "@/data/portfolio";

const badgeClass = "inline-flex rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted-foreground";

export function MaturityBadge({ maturity }: { maturity: ProjectMaturity }) {
  return <span className={badgeClass}>{maturity}</span>;
}

export function DemoBadge({ demo }: { demo: DemoAvailability }) {
  return (
    <span className={badgeClass}>
      {demo === "Temporarily unavailable" ? portfolioData.liveDemoNotice.pausedLabel : demo}
    </span>
  );
}

export function StatusBadges({ maturity, demo }: { maturity: ProjectMaturity; demo: DemoAvailability }) {
  return (
    <div className="flex flex-wrap gap-2">
      <MaturityBadge maturity={maturity} />
      <DemoBadge demo={demo} />
    </div>
  );
}
