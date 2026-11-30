"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/lib/useMediaQuery";

/**
 * A round label that follows the mouse over anything marked `data-cursor` ("View", "Play", "Copy").
 * Mouse devices only; the native cursor stays visible and clicks pass straight through the label.
 */
export default function ContextCursor() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [label, setLabel] = useState<string | null>(null);
  const shown = useRef(false);
  const last = useRef({ x: -200, y: -200 });
  const x = useSpring(useMotionValue(-200), { stiffness: 520, damping: 42, mass: 0.4 });
  const y = useSpring(useMotionValue(-200), { stiffness: 520, damping: 42, mass: 0.4 });

  useEffect(() => {
    if (!fine) return;
    const read = (target: Element | null) => {
      const value = target?.closest("[data-cursor]")?.getAttribute("data-cursor") ?? null;
      if (value && !shown.current) {
        // Appear where the mouse is, instead of sliding in from the last spot.
        x.jump(last.current.x);
        y.jump(last.current.y);
      }
      shown.current = Boolean(value);
      setLabel(value);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last.current = { x: e.clientX, y: e.clientY };
      x.set(e.clientX);
      y.set(e.clientY);
      read(e.target as Element | null);
    };
    // Content can scroll under a still mouse; check what is under it now.
    const onScroll = () => read(document.elementFromPoint(last.current.x, last.current.y));
    const onLeave = () => {
      shown.current = false;
      setLabel(null);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  return (
    <AnimatePresence>
      {label && (
        <motion.div
          aria-hidden
          style={{ x, y }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
          className="pointer-events-none fixed top-0 left-0 z-90 -mt-10 -ml-10 grid size-20 place-items-center rounded-full bg-ember font-mono text-[11px] font-medium tracking-[0.14em] text-ink uppercase shadow-[0_12px_30px_-12px_rgb(232_80_30/0.7)]"
        >
          {label}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
