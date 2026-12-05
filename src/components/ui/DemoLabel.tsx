import type { ReactNode } from "react";
import type { DemoAvailability } from "@/data/portfolio";

// Demo status with a matching dot: green when the live demo is available, red otherwise
// (paused, private, not published). The green matches MaturityLabel's Production.
export function DemoLabel({ demo, children, className = "" }: { demo: DemoAvailability; children: ReactNode; className?: string }) {
  const colour = demo === "Available" ? "text-[#7EC4A0]" : "text-[#F07C74]";
  return (
    <span className={`inline-flex items-center gap-1.5 ${colour} ${className}`}>
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      {children}
    </span>
  );
}
