"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

type Tip = { text: string; x: number; y: number; align: "left" | "center" | "right"; touch: boolean };

// Shows a cell's `data-tip` text right away, above the cell: on hover with a mouse, on tap with
// touch (the browser's own `title` tooltip waits about a second and never appears on touch).
// One listener on the wrapper serves every cell. Moving across the 3px gaps keeps the last tip.
export function HeatmapTooltip({ children }: { children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<Tip | null>(null);

  function show(event: PointerEvent<HTMLDivElement>) {
    const box = wrapper.current;
    const target = event.target as HTMLElement;
    const cell = target.closest<HTMLElement>("[data-tip]");
    if (!box) return;
    if (!cell) {
      // Gaps between squares belong to the grid itself; anything else (labels) hides the tip.
      if (!target.hasAttribute("data-heatmap-grid")) setTip(null);
      return;
    }
    const cellBox = cell.getBoundingClientRect();
    const wrapperBox = box.getBoundingClientRect();
    const left = cellBox.left - wrapperBox.left;
    const center = left + cellBox.width / 2;
    // Near either edge, line the tip up with the square's outer edge instead of centring it,
    // so it never spills past the heatmap.
    const align = center < 100 ? "left" : center > wrapperBox.width - 100 ? "right" : "center";
    const x = align === "left" ? left : align === "right" ? left + cellBox.width : center;
    setTip({ text: cell.dataset.tip ?? "", x, y: cellBox.top - wrapperBox.top, align, touch: event.pointerType === "touch" });
  }

  // A tapped tip stays until the next tap outside the heatmap.
  useEffect(() => {
    if (!tip?.touch) return;
    function hide(event: globalThis.PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setTip(null);
    }
    document.addEventListener("pointerdown", hide);
    return () => document.removeEventListener("pointerdown", hide);
  }, [tip?.touch]);

  const offset = tip?.align === "left" ? "0" : tip?.align === "right" ? "-100%" : "-50%";

  return (
    <div
      ref={wrapper}
      className="relative"
      onPointerOver={show}
      onPointerDown={show}
      onPointerLeave={(event) => { if (event.pointerType !== "touch") setTip(null); }}
    >
      {children}
      {tip && (
        <span
          aria-hidden="true"
          style={{ left: tip.x, top: tip.y, transform: `translate(${offset}, calc(-100% - 6px))` }}
          className="pointer-events-none absolute z-20 whitespace-nowrap rounded-sm border border-border bg-surface px-2 py-1 text-xs text-foreground shadow-lg"
        >
          {tip.text}
        </span>
      )}
    </div>
  );
}
