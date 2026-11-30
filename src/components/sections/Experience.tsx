"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experience } from "@/data/portfolio";
import DrawLine from "@/components/motion/DrawLine";
import Reveal from "@/components/motion/Reveal";
import Scramble from "@/components/motion/Scramble";
import Tag from "@/components/motion/Tag";
import SplitWords from "@/components/motion/SplitWords";
import SystemDiagram from "@/components/SystemDiagram";

const details = [
  ["Role", experience.role],
  ["Company", experience.company],
  ["Period", experience.period],
  ["Location", experience.location],
] as const;

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  // Phones only: the timeline rail fills with ember as the list scrolls past the middle of the screen.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.6", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" data-theme="dark" className="bg-night py-12 text-porcelain sm:py-20 md:py-32">
      <div className="shell">
        <header className="grid gap-8 pb-10 sm:gap-10 sm:pb-12 md:pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Tag className="text-night-muted!">Experience</Tag>
            <h2 className="h-section mt-6">
              <SplitWords text="Building production SaaS at Sogofy." accent={["production"]} />
            </h2>
          </div>
          <Reveal className="self-end lg:col-span-4 lg:col-start-9">
            {/* Phones: label above value in a 2 × 2 grid. sm up: label and value side by side. */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-base sm:grid-cols-[auto_1fr] sm:gap-y-2.5 md:text-sm">
              {details.map(([label, value]) => (
                <div key={label} className="sm:contents">
                  <dt className="font-mono text-[11px] tracking-[0.1em] text-night-muted uppercase">{label}</dt>
                  <dd className="mt-1 sm:mt-0">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </header>
        <DrawLine className="bg-white/25" />

        <ol ref={listRef} className="relative">
          {/* Timeline rail (phones only) */}
          <span aria-hidden className="absolute top-0 bottom-0 left-[4px] w-px bg-night-line md:hidden" />
          <motion.span
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute top-0 bottom-0 left-[4px] w-px origin-top bg-ember md:hidden"
          />

          {experience.work.map((item, i) => (
            <li
              key={item.title}
              className="relative grid gap-8 border-b border-night-line py-10 pl-7 sm:py-14 md:gap-10 md:py-20 md:pl-0 lg:grid-cols-12 lg:gap-12"
            >
              <Reveal className="min-w-0 lg:col-span-5">
                <p className="relative font-mono text-xs text-ember">
                  {/* Timeline dot, centred on the rail (phones only) */}
                  <span
                    aria-hidden
                    className="absolute top-1/2 -left-7 size-[9px] -translate-y-1/2 rounded-full bg-ember ring-4 ring-night md:hidden"
                  />
                  <Scramble
                    text={`${String(i + 1).padStart(2, "0")} / ${String(experience.work.length).padStart(2, "0")}`}
                  />
                </p>
                <h3 className="mt-4 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
                  {item.title}
                </h3>
                <ul className="mt-7 space-y-4">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="grid grid-cols-[1.25rem_1fr] text-base leading-relaxed text-night-text lg:text-[15px]"
                    >
                      <span aria-hidden className="mt-[0.7em] h-px w-2.5 bg-ember" />
                      {point}
                    </li>
                  ))}
                </ul>
                <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
                  {item.tags.map((tag) => (
                    <li key={tag} className="chip-night">
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.1} className="min-w-0 lg:col-span-7 lg:self-center">
                <figure className="frame rounded-2xl border border-night-line bg-night-2/50 p-3 md:p-5">
                  {/* Phones get a stacked version so nothing is cut off; the hidden copy never animates. */}
                  <div className="sm:hidden">
                    <SystemDiagram diagram={item.diagram} title={item.title} layout="column" />
                  </div>
                  <div className="hidden sm:block">
                    <SystemDiagram diagram={item.diagram} title={item.title} />
                  </div>
                  <figcaption className="mt-3 flex justify-between font-mono text-[10px] tracking-[0.12em] text-night-muted uppercase">
                    <span>Fig. {String(i + 1).padStart(2, "0")} — System sketch</span>
                    <span className="hidden sm:inline">{item.short}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
