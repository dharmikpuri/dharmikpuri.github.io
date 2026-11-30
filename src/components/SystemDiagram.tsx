"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { Diagram } from "@/data/portfolio";
import { useMediaQuery } from "@/lib/useMediaQuery";

// Grid layout: fixed 3 × 2 grid inside a 600 × 268 viewBox.
const W = 164;
const H = 70;
const COL_X = [16, 218, 420];
const ROW_Y = [24, 174];

// Column layout (phones): full-width boxes stacked in a 320-wide viewBox, so text stays legible.
const C_X = 8;
const C_W = 280;
const C_H = 52;
const C_GAP = 24;
const C_PAD = 8;

// Packets travel at a constant speed, so short hops are quick and long ones take longer.
const PX_PER_SECOND = 48;

type Node = Diagram["nodes"][number];
type Box = { x: number; y: number; w: number; h: number };
type Layout = {
  width: number;
  height: number;
  boxes: Record<string, Box>;
  paths: { d: string; len: number }[];
  text: { label: number; sub: number };
};

/**
 * Edge-to-edge connector between two boxes: straight when they share a row or column,
 * otherwise one elbow (leave sideways, arrive from above/below). Returns the path and its length.
 */
function connector(a: Node, b: Node) {
  const ax = COL_X[a.col];
  const ay = ROW_Y[a.row];
  const bx = COL_X[b.col];
  const by = ROW_Y[b.row];
  if (a.row === b.row) {
    const [x1, x2] = bx > ax ? [ax + W, bx] : [ax, bx + W];
    const y = ay + H / 2;
    return { d: `M${x1} ${y} L${x2} ${y}`, len: Math.abs(x2 - x1) };
  }
  if (a.col === b.col) {
    const [y1, y2] = by > ay ? [ay + H, by] : [ay, by + H];
    const x = ax + W / 2;
    return { d: `M${x} ${y1} L${x} ${y2}`, len: Math.abs(y2 - y1) };
  }
  const x1 = bx > ax ? ax + W : ax;
  const y1 = ay + H / 2;
  const x2 = bx + W / 2;
  const y2 = by > ay ? by : by + H;
  return { d: `M${x1} ${y1} H${x2} V${y2}`, len: Math.abs(x2 - x1) + Math.abs(y2 - y1) };
}

function gridLayout(diagram: Diagram): Layout {
  const byId = Object.fromEntries(diagram.nodes.map((n) => [n.id, n]));
  return {
    width: 600,
    height: 268,
    boxes: Object.fromEntries(diagram.nodes.map((n) => [n.id, { x: COL_X[n.col], y: ROW_Y[n.row], w: W, h: H }])),
    paths: diagram.edges.map(([a, b]) => connector(byId[a], byId[b])),
    text: { label: 30, sub: 51 },
  };
}

/**
 * One box per row, ordered by following the flow from the first node so most edges join neighbours.
 * Neighbours connect straight down (or up); an edge that skips boxes runs round the right-hand side.
 */
function columnLayout(diagram: Diagram): Layout {
  const order: string[] = [];
  const visit = (id: string) => {
    order.push(id);
    const next = diagram.edges.find(([a, b]) => a === id && !order.includes(b));
    if (next) visit(next[1]);
  };
  for (const n of diagram.nodes) if (!order.includes(n.id)) visit(n.id);

  const top = (i: number) => C_PAD + i * (C_H + C_GAP);
  const boxes = Object.fromEntries(order.map((id, i) => [id, { x: C_X, y: top(i), w: C_W, h: C_H }]));
  let detours = 0;
  const paths = diagram.edges.map(([a, b]) => {
    const i = order.indexOf(a);
    const j = order.indexOf(b);
    if (Math.abs(i - j) === 1) {
      const x = C_X + C_W / 2;
      const [y1, y2] = j > i ? [top(i) + C_H, top(j)] : [top(i), top(j) + C_H];
      return { d: `M${x} ${y1} L${x} ${y2}`, len: Math.abs(y2 - y1) };
    }
    const edge = C_X + C_W;
    const out = edge + 12 + 8 * detours++;
    const [y1, y2] = [top(i) + C_H / 2, top(j) + C_H / 2];
    return { d: `M${edge} ${y1} H${out} V${y2} H${edge}`, len: 2 * (out - edge) + Math.abs(y2 - y1) };
  });

  return {
    width: C_X + C_W + 12 + 8 * Math.max(detours, 1) + C_PAD,
    height: top(order.length) - C_GAP + C_PAD,
    boxes,
    paths,
    text: { label: 22, sub: 40 },
  };
}

/**
 * A dot travelling along `d`. SMIL `begin` times count from page load, so the animation is
 * started manually after `delay` seconds — the stagger holds however late the diagram mounts.
 */
function Packet({ d, dur, delay }: { d: string; dur: number; delay: number }) {
  const motionRef = useRef<SVGElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      (motionRef.current as SVGAnimationElement | null)?.beginElement();
      setOn(true);
    }, delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <circle r={2.6} opacity={on ? 1 : 0}>
      <animateMotion ref={motionRef} dur={`${dur}s`} begin="indefinite" repeatCount="indefinite" path={d} />
    </circle>
  );
}

/** Architecture sketch of a platform — data packets flow along the edges once it is on screen. */
export default function SystemDiagram({
  diagram,
  title,
  layout = "grid",
}: {
  diagram: Diagram;
  title: string;
  layout?: "grid" | "column";
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const byId = Object.fromEntries(diagram.nodes.map((n) => [n.id, n]));
  const { width, height, boxes, paths, text } = layout === "column" ? columnLayout(diagram) : gridLayout(diagram);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`Architecture of the ${title}: ${diagram.edges
        .map(([a, b]) => `${byId[a].label} to ${byId[b].label}`)
        .join(", ")}`}
      className="h-auto w-full"
    >
      {/* edges sit underneath the nodes, so they appear to meet the boxes' edges */}
      {diagram.edges.map(([from, to], i) => {
        const { d, len } = paths[i];
        const dur = Math.max(0.9, len / PX_PER_SECOND);
        return (
          <g key={`${from}-${to}`}>
            <motion.path
              d={d}
              fill="none"
              stroke="rgb(255 255 255 / 0.22)"
              strokeWidth={1}
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: [0.25, 1, 0.5, 1] }}
            />
            {inView && !reduced && (
              // Two packets per edge, half a cycle apart; staggered per edge so the flow reads in sequence.
              <g fill="#e8501e">
                {[0, 0.5].map((phase) => (
                  <Packet key={phase} d={d} dur={dur} delay={1 + i * 0.25 + phase * dur} />
                ))}
              </g>
            )}
          </g>
        );
      })}

      {diagram.nodes.map((n, i) => {
        const { x, y, w, h } = boxes[n.id];
        return (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          >
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={10}
              fill="#181817"
              stroke={n.accent ? "#e8501e" : "rgb(255 255 255 / 0.14)"}
            />
            {n.accent && <circle cx={x + w - 14} cy={y + 14} r={3} fill="#e8501e" />}
            <text x={x + 14} y={y + text.label} fill="#f5f4f0" fontSize={15} fontWeight={500} fontFamily="var(--font-geist)">
              {n.label}
            </text>
            {n.sub && (
              <text x={x + 14} y={y + text.sub} fill="#8a8984" fontSize={11} fontFamily="var(--font-geist-mono)">
                {n.sub}
              </text>
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}
