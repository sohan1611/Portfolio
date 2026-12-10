import { siteCopy, type ProjectResults as ProjectResultsData } from "@/data/portfolio";
import { formatDate } from "@/lib/format-date";

export function ProjectResults({ results }: { results: ProjectResultsData }) {
  const { asOf, evidence, note } = results;
  const caption = (
    <>
      {asOf && <>{siteCopy.asOf} <time dateTime={asOf}>{formatDate(asOf)}</time> · </>}
      {note}
    </>
  );
  const evidenceLinks = evidence && evidence.length > 0 && (
    <div>
      <div className="flex flex-wrap items-center gap-x-4">
        <span className="font-mono text-xs text-muted-foreground">{siteCopy.evidence}</span>
        {evidence.map(({ label, url, revision }) => (
          <div key={url} className="flex min-w-0 flex-wrap items-baseline gap-x-2">
            <a href={url} target="_blank" rel="noopener noreferrer" className="action-secondary max-w-full text-xs wrap-anywhere">{label}</a>
            {revision && (
              <span className="pb-1 font-mono text-xs text-muted-foreground">
                {siteCopy.evidenceCommit(revision.commit)} · <time dateTime={revision.date}>{formatDate(revision.date)}</time>
              </span>
            )}
          </div>
        ))}
      </div>
      {evidence.some(({ revision }) => revision) && (
        <p className="mt-1 text-xs text-muted-foreground">{siteCopy.evidencePinned}</p>
      )}
    </div>
  );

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
        <p className="mt-3 font-mono text-xs text-muted-foreground">{caption}</p>
        {evidenceLinks}
      </>
    );
  }

  const { bars, lowerIsBetter, metric, unit = "%" } = results;
  const values = bars.map(({ value }) => value);
  const max = Math.max(0, ...values);
  const best = lowerIsBetter ? Math.min(...values) : max;

  return (
    <>
      <figure className="mt-4">
        <p className="text-sm font-bold">{metric}</p>
        <ul className="mt-3 space-y-3">
          {bars.map(({ label, value }) => (
            <li key={label}>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span>{label}</span>
                <span className="font-mono whitespace-nowrap">{unit === "%" ? `${value}%` : `${value} ${unit}`}</span>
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
          {caption}{lowerIsBetter ? ` ${siteCopy.lowerIsBetter}` : ""}
        </figcaption>
      </figure>
      {evidenceLinks}
    </>
  );
}
