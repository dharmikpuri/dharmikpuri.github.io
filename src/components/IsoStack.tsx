"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

// Isometric projection: plate size S, thickness T, vertical step between plates.
const S = 170;
const T = 16;
const STEP = 62;
const COS = 0.866;

const pt = (x: number, y: number, z: number) => `${((x - y) * COS).toFixed(1)},${((x + y) * 0.5 - z).toFixed(1)}`;

const COLORS = {
  idle: { top: "#ffffff", left: "#ecebe6", right: "#e1dfd8", line: "#d3d0c6", text: "#111111", light: "#e8501e" },
  active: { top: "#e8501e", left: "#c9441a", right: "#a83a14", line: "#a83a14", text: "#111111", light: "#111111" },
};

type Layer = { label: string; count: number };

/**
 * The stack as an isometric drawing. Selecting a layer "opens" the stack there:
 * layers above it lift away so its labelled top face is fully visible.
 */
export default function IsoStack({
  layers,
  active,
  onSelect,
}: {
  layers: Layer[];
  active: number;
  onSelect: (i: number) => void;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hover, setHover] = useState<number | null>(null);
  const [assembled, setAssembled] = useState(false);
  const n = layers.length;

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setAssembled(true), 900);
    return () => clearTimeout(t);
  }, [inView]);

  const topY = -((n - 1) * STEP + T) - 44;

  return (
    <svg ref={ref} viewBox={`-160 ${topY} 320 ${S + 30 - topY}`} className="h-auto w-full select-none" aria-hidden>
      <defs>
        <filter id="iso-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* soft floor shadow */}
      <polygon
        points={[pt(0, 0, -6), pt(S, 0, -6), pt(S, S, -6), pt(0, S, -6)].join(" ")}
        fill="#111111"
        opacity={0.1}
        filter="url(#iso-shadow)"
      />

      {/* painter's order: bottom layer first */}
      {layers
        .map((layer, i) => ({ layer, i }))
        .reverse()
        .map(({ layer, i }) => {
          const z = (n - 1 - i) * STEP;
          const zt = z + T;
          const isActive = active === i;
          const c = isActive ? COLORS.active : COLORS.idle;
          const lift = i < active ? -26 : isActive ? -8 : hover === i ? -5 : 0;

          return (
            <motion.g
              key={layer.label}
              initial={{ opacity: 0, y: lift - 40 }}
              animate={inView ? { opacity: 1, y: lift } : {}}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 26,
                delay: assembled ? 0 : 0.1 + (n - 1 - i) * 0.12,
              }}
              onClick={() => onSelect(i)}
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
              className="cursor-pointer"
            >
              <polygon points={[pt(0, S, zt), pt(S, S, zt), pt(S, S, z), pt(0, S, z)].join(" ")} fill={c.left} stroke={c.line} strokeWidth={0.75} style={{ transition: "fill .4s" }} />
              <polygon points={[pt(S, 0, zt), pt(S, S, zt), pt(S, S, z), pt(S, 0, z)].join(" ")} fill={c.right} stroke={c.line} strokeWidth={0.75} style={{ transition: "fill .4s" }} />
              <polygon points={[pt(0, 0, zt), pt(S, 0, zt), pt(S, S, zt), pt(0, S, zt)].join(" ")} fill={c.top} stroke={c.line} strokeWidth={0.75} style={{ transition: "fill .4s" }} />

              {/* label printed on the top face, in the plate's own coordinates */}
              <g transform={`matrix(${COS},0.5,${-COS},0.5,0,${-zt})`}>
                <text x={16} y={S - 20} fontSize={19} fontWeight={600} letterSpacing={-0.4} fill={c.text} fontFamily="var(--font-geist)">
                  {layer.label}
                </text>
                <circle cx={S - 22} cy={22} r={4} fill={c.light} />
              </g>
            </motion.g>
          );
        })}
    </svg>
  );
}
