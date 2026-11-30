"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** A hairline that draws itself from the left when it scrolls into view. */
export default function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.2, delay, ease: [0.65, 0, 0.35, 1] }}
      className={cn("h-px w-full origin-left bg-ink", className)}
    />
  );
}
