import type { ProjectMaturity } from "@/data/portfolio";

// One status colour per maturity, with a matching dot, so the levels read apart at a glance:
// green for Production, gold for Prototype, blue for In development, grey for Archived.
// These are status colours only; links and actions keep the copper primary.
const MATURITY_COLOURS: Record<ProjectMaturity, string> = {
  Production: "text-[#7EC4A0]",
  Prototype: "text-[#E3BE5E]",
  "In development": "text-[#8DB4E2]",
  Archived: "text-muted-foreground",
};

export function MaturityLabel({ maturity, className = "" }: { maturity: ProjectMaturity; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${MATURITY_COLOURS[maturity]} ${className}`}>
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      {maturity}
    </span>
  );
}
