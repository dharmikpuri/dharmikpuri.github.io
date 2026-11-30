"use client";

import { motion } from "framer-motion";
import { cn, enterDelay } from "@/lib/utils";

type SplitWordsProps = {
  text: string;
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
  /** Words (exact match) set in the serif italic accent. */
  accent?: string[];
};

const STAGGER = 0.045;

/** Headline reveal: each word rises from behind a mask. */
export default function SplitWords({ text, className, delay = 0, immediate = false, accent = [] }: SplitWordsProps) {
  const words = text.split(" ");
  const mask = (word: string, i: number, inner: React.ReactNode) => (
    <span key={`${word}-${i}`} aria-hidden className="inline-flex overflow-hidden pb-[0.1em] align-bottom">
      {inner}
      {i < words.length - 1 && <span>&nbsp;</span>}
    </span>
  );

  // On mount means first screen: a CSS animation, so the headline paints before JavaScript loads.
  if (immediate) {
    return (
      <span className={cn("inline", className)} aria-label={text}>
        {words.map((word, i) =>
          mask(
            word,
            i,
            <span className={cn("enter-word inline-block", accent.includes(word) && "accent")} style={enterDelay(delay + i * STAGGER)}>
              {word}
            </span>,
          ),
        )}
      </span>
    );
  }

  return (
    <motion.span
      className={cn("inline", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ staggerChildren: STAGGER, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) =>
        mask(
          word,
          i,
          <motion.span
            className={cn("inline-block", accent.includes(word) && "accent")}
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>,
        ),
      )}
    </motion.span>
  );
}
