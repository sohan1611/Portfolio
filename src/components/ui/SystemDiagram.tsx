import type { CSSProperties } from "react";
import {
  siteCopy,
  type DiagramEdge,
  type DiagramNode,
  type DiagramSide,
  type SystemDiagram as SystemDiagramData,
} from "@/data/portfolio";
import { DiagramViewer } from "./DiagramViewer";

const DEFAULT_W = 144;
const R = 6;
const STORE_RY = 7;
const DASHED_NODE = "4 3";

type Point = [number, number];
type Rect = { x: number; y: number; w: number; h: number };
type LegendEntry = keyof typeof siteCopy.systemDiagramLegend;

function size(node: DiagramNode) {
  return {
    w: node.w ?? DEFAULT_W,
    h: node.h ?? (node.sub?.length ? 40 + 15 * node.sub.length : 44),
  };
}

function defaultSides(a: Rect, b: Rect): [DiagramSide, DiagramSide] {
  if (a.x + a.w <= b.x) return ["right", "left"];
  if (b.x + b.w <= a.x) return ["left", "right"];
  return a.y < b.y ? ["bottom", "top"] : ["top", "bottom"];
}

function anchor({ x, y, w, h }: Rect, side: DiagramSide, at?: number): Point {
  switch (side) {
    case "left":
      return [x, y + (at ?? h / 2)];
    case "right":
      return [x + w, y + (at ?? h / 2)];
    case "top":
      return [x + (at ?? w / 2), y];
    case "bottom":
      return [x + (at ?? w / 2), y + h];
  }
}

function route(edge: DiagramEdge, from: Rect, to: Rect): Point[] {
  const [defaultFrom, defaultTo] = defaultSides(from, to);
  const fromSide = edge.fromSide ?? defaultFrom;
  const toSide = edge.toSide ?? defaultTo;
  const start = anchor(from, fromSide, edge.fromAt);
  const end = anchor(to, toSide, edge.toAt);
  if (edge.via) return [start, ...edge.via, end];

  const [startX, startY] = start;
  const [endX, endY] = end;
  const fromHorizontal = fromSide === "left" || fromSide === "right";
  const toHorizontal = toSide === "left" || toSide === "right";

  if (fromHorizontal && toHorizontal) {
    if (startY === endY) return [start, end];
    const x = edge.bend ?? (startX + endX) / 2;
    return [start, [x, startY], [x, endY], end];
  }

  if (!fromHorizontal && !toHorizontal) {
    if (startX === endX) return [start, end];
    const y = edge.bend ?? (startY + endY) / 2;
    return [start, [startX, y], [endX, y], end];
  }

  return [start, fromHorizontal ? [endX, startY] : [startX, endY], end];
}

function pathD(points: Point[]) {
  let path = `M ${points[0]}`;

  for (let index = 1; index < points.length - 1; index++) {
    const [prevX, prevY] = points[index - 1];
    const [x, y] = points[index];
    const [nextX, nextY] = points[index + 1];
    const prevLength = Math.hypot(x - prevX, y - prevY);
    const nextLength = Math.hypot(nextX - x, nextY - y);
    const radius = Math.min(R, prevLength / 2, nextLength / 2);

    if (radius === 0) {
      path += ` L ${x},${y}`;
      continue;
    }

    const beforeX = x + ((prevX - x) * radius) / prevLength;
    const beforeY = y + ((prevY - y) * radius) / prevLength;
    const afterX = x + ((nextX - x) * radius) / nextLength;
    const afterY = y + ((nextY - y) * radius) / nextLength;
    path += ` L ${beforeX},${beforeY} Q ${x},${y} ${afterX},${afterY}`;
  }

  return `${path} L ${points[points.length - 1]}`;
}

function labelPos(points: Point[], edge: DiagramEdge): Point {
  if (edge.labelAt) return edge.labelAt;

  let midpoint = points[0];
  let longest = -1;

  for (let index = 1; index < points.length; index++) {
    const [startX, startY] = points[index - 1];
    const [endX, endY] = points[index];
    const length = Math.hypot(endX - startX, endY - startY);

    if (length > longest) {
      longest = length;
      midpoint = [(startX + endX) / 2, (startY + endY) / 2];
    }
  }

  return midpoint;
}

function StoreShape({ x, y, w, h, ry, dash }: Rect & { ry: number; dash?: string }) {
  const rx = w / 2;
  return (
    <>
      <path
        d={`M ${x},${y + ry} A ${rx},${ry} 0 0 1 ${x + w},${y + ry} V ${y + h - ry} A ${rx},${ry} 0 0 1 ${x},${y + h - ry} Z`}
        className="fill-surface stroke-border"
        strokeDasharray={dash}
      />
      <ellipse
        cx={x + rx}
        cy={y + ry}
        rx={rx}
        ry={ry}
        fill="none"
        className="stroke-border"
        strokeDasharray={dash}
      />
    </>
  );
}

function Node({ node }: { node: DiagramNode & Rect }) {
  const { x, y, w, h, kind, label, sub, dormant } = node;
  const dash = kind === "external" || dormant ? DASHED_NODE : undefined;
  const top = kind === "store" ? STORE_RY : 0;

  return (
    <g opacity={dormant ? 0.6 : undefined}>
      {kind === "store" ? (
        <StoreShape x={x} y={y} w={w} h={h} ry={STORE_RY} dash={dash} />
      ) : (
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={kind === "client" ? 14 : 4}
          className={kind === "external" ? "fill-background stroke-border" : "fill-surface stroke-border"}
          strokeDasharray={dash}
        />
      )}
      {kind === "worker" && (
        <rect x={x} y={y + 4} width={3} height={h - 8} className="fill-accent" />
      )}
      {kind === "queue" && [18, 12, 6].map((offset) => (
        <line
          key={offset}
          x1={x + w - offset}
          x2={x + w - offset}
          y1={y + 10}
          y2={y + h - 10}
          className="stroke-border"
        />
      ))}
      <text x={x + 12} y={y + top + 21} className="fill-foreground font-sans" fontWeight={700} fontSize={14}>
        {label}
      </text>
      {sub?.map((line, index) => (
        <text
          key={index}
          x={x + 12}
          y={y + top + 38 + 15 * index}
          className="fill-muted-foreground font-sans"
          fontSize={12}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function LegendSwatch({ entry }: { entry: LegendEntry }) {
  const isArrow = entry === "call" || entry === "async";
  const dormant = entry === "dormant";
  const external = entry === "external";

  return (
    <svg viewBox="0 0 22 14" width={22} height={14} aria-hidden="true">
      {isArrow ? (
        <>
          <line
            x1={1}
            x2={16}
            y1={7}
            y2={7}
            className="stroke-accent"
            strokeWidth={1.5}
            strokeDasharray={entry === "async" ? "5 4" : undefined}
          />
          <path d="M15,4 L21,7 L15,10 Z" className="fill-accent" />
        </>
      ) : entry === "store" ? (
        <StoreShape x={1} y={1} w={20} h={12} ry={3} />
      ) : (
        <g opacity={dormant ? 0.6 : undefined}>
          <rect
            x={1}
            y={1}
            width={20}
            height={12}
            rx={entry === "client" ? 6 : 2}
            className={external ? "fill-background stroke-border" : "fill-surface stroke-border"}
            strokeDasharray={external || dormant ? DASHED_NODE : undefined}
          />
          {entry === "worker" && (
            <rect x={1} y={3} width={3} height={8} className="fill-accent" />
          )}
          {entry === "queue" && [11, 14, 17].map((x) => (
            <line key={x} x1={x} x2={x} y1={4} y2={10} className="stroke-border" />
          ))}
        </g>
      )}
    </svg>
  );
}

export function SystemDiagram({ diagram, title }: { diagram: SystemDiagramData; title: string }) {
  const { width, height, groups } = diagram;
  const nodes = diagram.nodes.map((node) => ({ ...node, ...size(node) }));
  const endpoints = new Map([...groups, ...nodes].map((endpoint) => [endpoint.id, endpoint]));

  function rectOf(id: string) {
    const rect = endpoints.get(id);
    if (!rect) throw new Error(`Unknown system diagram endpoint: ${id}`);
    return rect;
  }

  const edges = diagram.edges.map((edge, index) => {
    const from = rectOf(edge.from);
    const to = rectOf(edge.to);
    return {
      edge,
      key: `${edge.from}-${edge.to}-${index}`,
      fromLabel: from.label,
      toLabel: to.label,
      points: route(edge, from, to),
    };
  });

  const usedEntries = new Set<LegendEntry>(nodes.map((node) => node.kind));
  for (const { edge } of edges) usedEntries.add(edge.async ? "async" : "call");
  if (nodes.some((node) => node.dormant)) usedEntries.add("dormant");
  const legend = siteCopy.systemDiagramLegend;
  const legendEntries = (Object.keys(legend) as LegendEntry[]).filter((entry) => usedEntries.has(entry));

  function renderSvg(markerId: string, style: CSSProperties) {
    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden="true"
        className="block h-auto w-full"
        style={style}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 8 8"
            refX={7.5}
            refY={4}
            markerWidth={8}
            markerHeight={8}
            markerUnits="userSpaceOnUse"
            orient="auto"
          >
            <path d="M0,0 L8,4 L0,8 z" className="fill-accent" />
          </marker>
        </defs>
        {groups.map(({ id, label, x, y, w, h }) => (
          <g key={id}>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={8}
              fill="none"
              className="stroke-border"
              strokeDasharray="6 4"
            />
            <text
              x={x + 10}
              y={y + 16}
              className="fill-muted-foreground font-mono"
              fontSize={10.5}
              letterSpacing={1}
            >
              {label.toUpperCase()}
            </text>
          </g>
        ))}
        {edges.map(({ edge, key, points }) => (
          <path
            key={key}
            d={pathD(points)}
            fill="none"
            className="stroke-accent"
            strokeWidth={1.5}
            strokeDasharray={edge.async ? "5 4" : undefined}
            markerEnd={`url(#${markerId})`}
          />
        ))}
        {nodes.map((node) => <Node key={node.id} node={node} />)}
        {edges.map(({ edge, key, points }) => {
          if (!edge.label) return null;
          const [x, y] = labelPos(points, edge);
          const w = edge.label.length * 6.7 + 10;
          return (
            <g key={key}>
              <rect x={x - w / 2} y={y - 9} width={w} height={16} rx={3} className="fill-background" />
              <text
                x={x}
                y={y + 3.5}
                textAnchor="middle"
                className="fill-muted-foreground font-mono"
                fontSize={11}
              >
                {edge.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  return (
    <>
      <figure className="mt-5">
        <DiagramViewer
          title={title}
          naturalWidth={width}
          enlarged={renderSvg("system-diagram-arrow-lg", { width: "100%", height: "auto" })}
        >
          <div role="region" aria-label={siteCopy.systemDiagramLabel} tabIndex={0} className="overflow-x-auto">
            {renderSvg("system-diagram-arrow", { minWidth: Math.round(width * 0.82), maxWidth: Math.round(width * 1.3) })}
          </div>
          <p className="mt-2 font-mono text-xs text-muted-foreground md:hidden">{siteCopy.systemDiagramScrollHint}</p>
        </DiagramViewer>
        <ul role="list" className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
          {legendEntries.map((entry) => (
            <li key={entry} className="flex items-center gap-2">
              <LegendSwatch entry={entry} />
              {legend[entry]}
            </li>
          ))}
        </ul>
        <figcaption className="mt-3 font-mono text-xs text-muted-foreground">{siteCopy.systemDiagramCaption}</figcaption>
      </figure>
      <details className="mt-3 text-sm">
        <summary className="inline-flex min-h-11 cursor-pointer items-center font-mono text-xs text-primary">
          {siteCopy.diagramTextVersion}
        </summary>
        <div className="space-y-4 md:grid md:grid-cols-2 md:gap-6 md:space-y-0">
          <div>
            <h3 className="text-sm font-bold">{siteCopy.systemDiagramComponents}</h3>
            <ul role="list" className="mt-1 space-y-1 text-muted-foreground">
              {nodes.map(({ id, label, sub, dormant }) => {
                const detail = sub?.filter(Boolean).join(" ");
                return (
                  <li key={id}>
                    {label}{detail && ` — ${detail}`}{dormant && `, ${legend.dormant.toLowerCase()}`}
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold">{siteCopy.systemDiagramConnections}</h3>
            <ul role="list" className="mt-1 space-y-1 text-muted-foreground">
              {edges.map(({ edge, key, fromLabel, toLabel }) => (
                <li key={key}>
                  {fromLabel} → {toLabel}{edge.label && `: ${edge.label}`}{edge.async && ` (${legend.async.toLowerCase()})`}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </>
  );
}
