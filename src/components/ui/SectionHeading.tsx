import type { ReactNode } from "react";

export function SectionHeading({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 border-b border-border pb-2">
      <h2 className="text-2xl font-bold">{children}</h2>
      {action}
    </div>
  );
}
