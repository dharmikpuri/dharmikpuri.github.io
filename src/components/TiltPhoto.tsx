"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useMediaQuery } from "@/lib/useMediaQuery";

/**
 * Portrait as a rounded card with depth: a soft plate behind it, a layered shadow and a slight
 * resting tilt. With a mouse, the card tilts toward the pointer and a soft light follows it.
 * Touch screens and reduced motion keep the resting tilt only.
 */
export default function TiltPhoto({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const live = fine && !reduce;

  // Pointer position inside the card, 0 to 1 on each axis; 0.5 is the centre (resting pose).
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 140, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 140, damping: 18, mass: 0.6 });

  const rotateY = useTransform(sx, (v) => -5 + (v - 0.5) * 16);
  const rotateX = useTransform(sy, (v) => 2 - (v - 0.5) * 12);
  const lightX = useTransform(sx, [0, 1], ["15%", "85%"]);
  const lightY = useTransform(sy, [0, 1], ["10%", "90%"]);
  const light = useMotionTemplate`radial-gradient(circle at ${lightX} ${lightY}, rgb(255 255 255 / 0.32), transparent 55%)`;

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!live) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div style={{ perspective: 1100 }} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div className="relative" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {/* Plate behind the photo: gives the card its depth. */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-[22px] border border-black/[0.07] bg-[#e6e3db] shadow-[0_24px_50px_-30px_rgb(17_17_17/0.35)] md:rounded-[28px]"
          style={{ transform: "translate3d(16px, 18px, -24px)" }}
        />
        <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-mist shadow-[0_40px_70px_-32px_rgb(17_17_17/0.5),0_16px_28px_-18px_rgb(17_17_17/0.35)] md:rounded-[28px]">
          <Image
            src={src}
            alt={alt}
            fill
            // In the first screen at every width, so it loads straight away.
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 240px, 200px"
            // The file is already cropped to 4:5, so it shows whole: the folded arms stay in frame.
            className="object-cover object-top"
          />
          {live && (
            <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: light }} />
          )}
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-black/5 ring-inset" />
        </div>
      </motion.div>
    </div>
  );
}
