"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bitcoin, Braces, FileSearch, KeyRound, Sparkles, Waypoints, type LucideIcon } from "lucide-react";
import { integrations, stack } from "@/data/portfolio";
import { techLogos } from "@/data/techLogos";
import { cn } from "@/lib/utils";
import IsoStack from "@/components/IsoStack";
import DrawLine from "@/components/motion/DrawLine";
import Reveal from "@/components/motion/Reveal";
import SplitWords from "@/components/motion/SplitWords";
import Tag from "@/components/motion/Tag";

const layers = [
  ...stack.map((s) => ({ ...s, short: s.layer })),
  { layer: "APIs & integrations", short: "APIs", caption: "Auth, payments and messaging", items: integrations },
];
const total = layers.reduce((sum, l) => sum + l.items.length, 0);

// Concepts and brands without a published logo get a plain line icon instead of a made-up mark.
const conceptIcons: Record<string, LucideIcon> = {
  "RAG (Retrieval-Augmented Generation)": FileSearch,
  "Embeddings & semantic search": Waypoints,
  OpenAI: Sparkles,
  Cryptomus: Bitcoin,
  "REST APIs": Braces,
  "OAuth 2.0": KeyRound,
};

/** The tool's own logo in its brand colour, in a small tile beside its name. */
function TechMark({ name }: { name: string }) {
  const logo = techLogos[name];
  const Concept = conceptIcons[name];
  return (
    <span
      aria-hidden
      className="grid size-10 shrink-0 place-items-center rounded-lg border border-hairline bg-porcelain transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110"
    >
      {logo ? (
        <svg viewBox={logo.viewBox} className="size-5 text-ink" dangerouslySetInnerHTML={{ __html: logo.body }} />
      ) : Concept ? (
        <Concept size={18} strokeWidth={1.75} className="text-graphite" />
      ) : (
        <span className="font-mono text-[11px] text-steel">{name.slice(0, 2)}</span>
      )}
    </span>
  );
}

export default function Stack() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e: React.KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + layers.length) % layers.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="stack" className="border-t border-hairline bg-mist/50 py-12 sm:py-20 md:py-32">
      <div className="shell">
        <header className="grid gap-8 pb-10 sm:pb-12 md:pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Tag>Stack</Tag>
            <h2 className="h-section mt-6">
              <SplitWords text="Full stack, layer by layer." accent={["layer"]} />
            </h2>
          </div>
          <Reveal className="self-end lg:col-span-4 lg:col-start-9">
            <p className="text-graphite">
              MERN and Next.js at the core, PostgreSQL and MongoDB for data, and RAG for AI features. Where a tool appears
              in the work above, it&apos;s noted beside it.
            </p>
          </Reveal>
        </header>
        <DrawLine />

        <div className="grid gap-10 pt-10 sm:pt-12 md:pt-16 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="mx-auto max-w-72 sm:max-w-sm lg:sticky lg:top-28 lg:max-w-none">
              <IsoStack
                layers={layers.map((l) => ({ label: l.short, count: l.items.length }))}
                active={active}
                onSelect={setActive}
              />
              <p className="mt-2 text-center font-mono text-[11px] text-steel lg:text-left">
                {layers.length} layers · {total} tools — select a layer
              </p>
            </div>
          </Reveal>

          <div className="min-w-0 lg:col-span-7">
            <div
              role="tablist"
              aria-label="Stack layers"
              onKeyDown={onKeyDown}
              className="flex flex-wrap gap-2"
            >
              {layers.map((l, i) => (
                <button
                  key={l.layer}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`stack-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls={`stack-panel-${i}`}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 touch:min-h-11",
                    active === i
                      ? "border-ink bg-ink text-porcelain"
                      : "border-ink/15 bg-paper text-graphite hover:border-ink/40 hover:text-ink",
                  )}
                >
                  {l.short}
                  <span className={cn("font-mono text-[11px]", active === i ? "text-ember" : "text-steel")}>
                    {String(l.items.length).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>

            {/* Every panel stays in the HTML; only the selected one is shown. */}
            {layers.map((l, i) => (
              <div
                key={l.layer}
                role="tabpanel"
                id={`stack-panel-${i}`}
                aria-labelledby={`stack-tab-${i}`}
                hidden={active !== i}
                className="mt-8"
              >
                <motion.div
                  initial={false}
                  animate={active === i ? "show" : "hide"}
                  variants={{ show: { transition: { staggerChildren: 0.035 } }, hide: {} }}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="text-3xl font-semibold tracking-[-0.035em] md:text-4xl">{l.layer}</h3>
                    <span className="text-sm text-steel">{l.caption}</span>
                  </div>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {l.items.map((s) => (
                      <motion.li
                        key={s.name}
                        variants={{ hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                        transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                        className="group flex items-center gap-3.5 rounded-xl border border-hairline bg-paper px-3.5 py-3 transition-colors duration-300 hover:border-ink/25"
                      >
                        <TechMark name={s.name} />
                        <span className="flex min-w-0 flex-1 flex-col justify-center">
                          <span className="flex items-center justify-between gap-3 font-medium">
                            {s.name}
                            {s.context && <span className="size-1.5 shrink-0 rounded-full bg-ember" aria-hidden />}
                          </span>
                          {s.context && <span className="mt-0.5 font-mono text-[11px] text-steel">Used in · {s.context}</span>}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}

            <p className="mt-6 flex items-center gap-2 font-mono text-[11px] text-steel">
              <span className="size-1.5 rounded-full bg-ember" aria-hidden />
              Used in the experience or projects above
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
