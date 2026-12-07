import { siteCopy, type ProjectResults as ProjectResultsData } from "@/data/portfolio";

export function ProjectResults({ results }: { results: ProjectResultsData }) {
  if (results.kind === "stats") {
    return (
      <>
        <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded border border-border bg-border sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
          {results.items.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse bg-background p-4 last:odd:col-span-2 sm:last:odd:col-span-1">
              <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
              <dd className="text-3xl font-black text-foreground lg:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 font-mono text-xs text-muted-foreground">{results.note}</p>
      </>
    );
  }

  const { bars, lowerIsBetter, metric, note } = results;
  const values = bars.map(({ value }) => value);
  const max = Math.max(0, ...values);
  const best = lowerIsBetter ? Math.min(...values) : max;

  return (
    <figure className="mt-4">
      <p className="text-sm font-bold">{metric}</p>
      <ul className="mt-3 space-y-3">
        {bars.map(({ label, value }) => (
          <li key={label}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span>{label}</span>
              <span className="font-mono">{value}%</span>
            </div>
            <div aria-hidden="true" className="mt-1 h-2.5 rounded-full bg-hover">
              <div
                className={`h-full rounded-full ${value === best ? "bg-accent" : "bg-muted-foreground/40"}`}
                style={{ width: `${max === 0 ? 0 : (value / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="mt-3 font-mono text-xs text-muted-foreground">
        {note}{lowerIsBetter ? ` ${siteCopy.lowerIsBetter}` : ""}
      </figcaption>
    </figure>
  );
}
