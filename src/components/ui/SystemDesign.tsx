import { siteCopy, type SystemDesign as SystemDesignData } from "@/data/portfolio";
import { SystemDiagram } from "./SystemDiagram";

export function SystemDesign({ design }: { design: SystemDesignData }) {
  const { layers } = design;

  return (
    <>
      <p className="mt-3 text-muted-foreground">{design.overview}</p>
      {design.diagram ? (
        <SystemDiagram diagram={design.diagram} />
      ) : layers && (
        <figure className="mt-5">
          <ol role="list">
            {layers.map(({ name, note, nodes }, layerIndex) => (
              <li key={name}>
                <p className="mb-2 font-mono text-xs uppercase tracking-wide text-muted-foreground">
                  {name}{note && ` · ${note}`}
                </p>
                <ul role="list" className="grid gap-2 sm:grid-cols-2 xl:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
                  {nodes.map(({ label, detail, dormant }) => (
                    <li
                      key={label}
                      className={`rounded border border-border bg-surface p-3${dormant ? " border-dashed" : ""}`}
                    >
                      <p className="text-sm font-bold text-primary">{label}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                      {dormant && (
                        <p className="mt-2 font-mono text-xs text-muted-foreground">{siteCopy.systemDesignDormant}</p>
                      )}
                    </li>
                  ))}
                </ul>
                {layerIndex < layers.length - 1 && (
                  <div aria-hidden="true" className="flex flex-col items-center pt-1 pb-2">
                    <span className="h-4 w-px bg-accent" />
                    <span className="size-[7px] bg-accent [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                  </div>
                )}
              </li>
            ))}
          </ol>
          <figcaption className="mt-3 font-mono text-xs text-muted-foreground">{siteCopy.systemDesignCaption}</figcaption>
        </figure>
      )}

      {design.flows && (
        <>
          <h3 className="mt-8 text-lg font-bold">{siteCopy.systemDesignFlows}</h3>
          <div className="divide-y divide-border border-b border-border">
            {design.flows.map(({ name, steps }) => (
              <div key={name} className="py-3">
                <p className="text-sm font-bold">{name}</p>
                <ol role="list" className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-muted-foreground">
                  {steps.map((step, index) => (
                    <li key={`${index}-${step}`} className="flex min-w-0 items-center gap-2">
                      <span className="wrap-anywhere">{step}</span>
                      {index < steps.length - 1 && <span aria-hidden="true" className="text-accent">→</span>}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </>
      )}

      <h3 className="mt-8 text-lg font-bold">{siteCopy.systemDesignDecisions}</h3>
      <ul role="list" className="divide-y divide-border border-b border-border">
        {design.decisions.map(({ title, detail }) => (
          <li key={title} className="py-3">
            <p className="font-bold">{title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
