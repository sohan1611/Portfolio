import { siteCopy, type ProjectDomain } from "@/data/portfolio";

export function ProjectGraphic({ domain }: { domain: ProjectDomain }) {
  return (
    <div aria-hidden="true" className="flex aspect-[16/10] flex-col overflow-hidden rounded border border-border transition-colors group-hover:border-primary">
      <div className="flex h-6 shrink-0 items-center gap-1 border-b border-border px-3">
        {[0, 1, 2].map((dot) => <span key={dot} className="size-[3px] rounded-full bg-muted-foreground" />)}
      </div>
      <svg viewBox="0 0 320 120" className="h-full min-h-0 w-full">
        {domain === "Web products" ? (
          <>
            <rect x="12" y="9" width="59" height="102" rx="3" className="fill-surface" />
            {[20, 32, 44, 56].map((y) => <path key={y} d={`M23 ${y}h35`} className="stroke-border" strokeWidth="3" strokeLinecap="round" />)}
            {[9, 44, 79].map((y) => (
              <g key={y}>
                <rect x="81" y={y} width="227" height="29" rx="3" className="fill-surface stroke-border" />
                <path d={`M94 ${y + 10}h74`} className="stroke-primary" strokeWidth="3" strokeLinecap="round" />
              </g>
            ))}
          </>
        ) : domain === "AI systems" ? (
          <>
            <path d="M150 60 66 30m84 30L66 90m103-30 84-30m-84 30 84 30" className="stroke-accent" strokeWidth="2" />
            <rect x="140" y="48" width="40" height="24" rx="4" className="fill-accent" />
            {[[51, 21], [51, 81], [238, 21], [238, 81]].map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="30" height="18" rx="3" className="fill-hover stroke-border" />
            ))}
          </>
        ) : (
          <>
            <path d="M16 108h288" className="stroke-border" />
            {[26, 40, 34, 62, 51, 77, 89].map((height, index, bars) => (
              <rect key={height} x={24 + index * 40} y={107 - height} width="31" height={height} rx="2" className={index === bars.length - 1 ? "fill-accent" : "fill-hover"} />
            ))}
          </>
        )}
      </svg>
      <span className="shrink-0 px-3 pb-2 font-mono text-[10px] text-muted-foreground uppercase">{siteCopy.conceptGraphic}</span>
    </div>
  );
}
