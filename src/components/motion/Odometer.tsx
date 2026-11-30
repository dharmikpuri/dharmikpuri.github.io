"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

/** Digits roll into place like a mechanical counter; other characters stay static. */
export default function Odometer({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <span ref={ref} className="inline-flex">
      <span className="sr-only">{value}</span>
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          // The invisible digit sizes the slot to the final glyph, so kerning matches static text
          // (a column of 0–9 would otherwise be as wide as the widest digit).
          <span key={i} aria-hidden className="relative inline-block h-[1em] overflow-hidden leading-none">
            <span className="invisible">{ch}</span>
            <motion.span
              className="absolute top-0 left-1/2 flex flex-col items-center"
              style={{ x: "-50%" }}
              initial={{ y: "0em" }}
              animate={inView ? { y: `-${Number(ch)}em` } : {}}
              transition={{ duration: 1.4, delay: delay + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d} className="h-[1em] leading-none">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        ) : (
          <span key={i} aria-hidden className="leading-none whitespace-pre">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
