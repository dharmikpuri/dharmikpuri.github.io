"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/lib/useMediaQuery";
import SwapArrow from "@/components/motion/SwapArrow";

type Pose = { x: string; y: string; rotate: number };

// Resting: the screens sit tucked inside, only their top edges showing above the front panel.
const REST: Pose[] = [
  { x: "-7%", y: "16%", rotate: -4 },
  { x: "0%", y: "9%", rotate: 1 },
  { x: "7%", y: "17%", rotate: 4 },
  { x: "2%", y: "12%", rotate: -1.5 },
  { x: "-4%", y: "14%", rotate: -2.5 },
  { x: "5%", y: "11%", rotate: 2.5 },
];
// Open: they rise out of the folder and fan across it.
const FAN: Record<number, Pose[]> = {
  1: [{ x: "0%", y: "-64%", rotate: -2 }],
  2: [
    { x: "-24%", y: "-56%", rotate: -7 },
    { x: "24%", y: "-60%", rotate: 6 },
  ],
  3: [
    { x: "-36%", y: "-52%", rotate: -9 },
    { x: "0%", y: "-66%", rotate: -1 },
    { x: "36%", y: "-54%", rotate: 8 },
  ],
  4: [
    { x: "-46%", y: "-46%", rotate: -11 },
    { x: "-15%", y: "-64%", rotate: -4 },
    { x: "15%", y: "-64%", rotate: 4 },
    { x: "46%", y: "-46%", rotate: 11 },
  ],
  // Five and six screens fan out like a hand of cards; hovering one brings it to the front.
  5: [
    { x: "-59%", y: "-40%", rotate: -12 },
    { x: "-29%", y: "-56%", rotate: -6 },
    { x: "0%", y: "-64%", rotate: 0 },
    { x: "29%", y: "-56%", rotate: 6 },
    { x: "59%", y: "-40%", rotate: 12 },
  ],
  6: [
    { x: "-69%", y: "-36%", rotate: -13 },
    { x: "-41%", y: "-52%", rotate: -8 },
    { x: "-14%", y: "-62%", rotate: -3 },
    { x: "14%", y: "-62%", rotate: 3 },
    { x: "41%", y: "-52%", rotate: 8 },
    { x: "69%", y: "-36%", rotate: 13 },
  ],
};

/** Screen width as a share of the folder: narrower as more screens share the fan. */
const screenWidth = (n: number) => (n >= 6 ? 42 : n === 5 ? 44 : n === 4 ? 50 : 56);

/**
 * The project's screens kept in a folder of its brand colour (`--p`, set by the project row).
 * Mouse: hovering opens it and the screens fan out; hovering a screen lifts it to the front.
 * Touch: it opens once it is mostly on screen. Keyboard: it opens on focus.
 * The whole folder links to the live product. Holds up to six screens.
 */
export default function ScreensFolder({
  title,
  live,
  shots,
  compact,
}: {
  title: string;
  live: string;
  shots: string[];
  /** Smaller title, for the earlier-project rows. */
  compact?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const inView = useInView(ref, { amount: 0.6 });
  const [focused, setFocused] = useState(false);
  const screens = shots.slice(0, 6);
  const n = screens.length;
  const fan = FAN[n] ?? FAN[3];
  const width = screenWidth(n);
  const open = (!fine && inView) || focused;

  return (
    <motion.a
      ref={ref}
      href={live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${title} live demo`}
      data-cursor="View"
      initial="rest"
      animate={open ? "open" : "rest"}
      whileHover={fine ? "open" : undefined}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className="frame group relative block aspect-[16/12] select-none"
    >
      {/* Back panel and tab */}
      <div aria-hidden className="absolute inset-x-0 top-[24%] bottom-0 rounded-[22px] bg-[color-mix(in_oklab,var(--p)_58%,#0b0b0b)]" />
      <div
        aria-hidden
        className="absolute top-[19%] left-[5%] h-[7%] w-[32%] rounded-t-[14px] bg-[color-mix(in_oklab,var(--p)_58%,#0b0b0b)]"
      />

      {screens.map((src, k) => (
        <motion.div
          key={src}
          aria-hidden
          variants={{ rest: REST[k], open: fan[k] }}
          whileHover={fine && n > 1 ? { scale: 1.08, rotate: 0, zIndex: 30 } : undefined}
          transition={{ type: "spring", stiffness: 240, damping: 24, mass: 0.9, delay: open || fine ? k * 0.035 : 0 }}
          className="absolute top-[33%] rounded-[10px] bg-paper p-[0.7%] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.5)]"
          style={{ left: `${(100 - width) / 2}%`, width: `${width}%`, zIndex: k + 1 }}
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-[7px] bg-mist">
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 400px, 56vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      ))}

      {/* Front panel: tinted glass, so the screens behind it still read faintly. */}
      <div
        className="absolute inset-x-0 bottom-0 z-10 h-[52%] overflow-hidden rounded-[22px] backdrop-blur-[6px] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-y-[2%]"
        style={{
          background:
            "linear-gradient(165deg, color-mix(in oklab, var(--p) 82%, white) 0%, color-mix(in oklab, var(--p) 94%, transparent) 42%, color-mix(in oklab, var(--p) 88%, #0b0b0b) 100%)",
          boxShadow:
            "inset 0 1px 0 rgb(255 255 255 / 0.4), 0 30px 60px -32px color-mix(in oklab, var(--p) 75%, transparent)",
        }}
      >
        <div className="flex h-full flex-col justify-between p-[5%] text-white">
          <span className="font-mono text-[11px] tracking-[0.14em] text-white/90 uppercase">
            Screens · {String(n).padStart(2, "0")}
          </span>
          <span className="flex items-end justify-between gap-4">
            <span
              className={cn(
                "leading-none font-semibold tracking-[-0.04em]",
                compact ? "text-[clamp(1.5rem,2.4vw,2.1rem)]" : "text-[clamp(1.7rem,3vw,2.6rem)]",
              )}
            >
              {title}
            </span>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/20 ring-1 ring-white/30 transition-colors duration-300 group-hover:bg-white group-hover:text-(--p)">
              <SwapArrow size={16} />
            </span>
          </span>
        </div>
      </div>
    </motion.a>
  );
}
