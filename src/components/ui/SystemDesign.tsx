import { siteCopy, type SystemDesign as SystemDesignData } from "@/data/portfolio";
import { SystemDiagram } from "./SystemDiagram";

export function SystemDesign({ design, title }: { design: SystemDesignData; title: string }) {
  return (
    <>
      <p className="mt-3 text-muted-foreground">{design.overview}</p>
      <SystemDiagram diagram={design.diagram} title={title} />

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
