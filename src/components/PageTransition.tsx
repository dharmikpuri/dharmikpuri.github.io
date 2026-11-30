"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { jumpTo, setNavigate } from "@/lib/utils";

type Phase = "idle" | "cover" | "reveal";
const Ctx = createContext<(href: string, label: string) => void>(() => {});

const COVER_MS = 650;
const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Page changes between the home page and the case studies go behind a curtain:
 * it rises over the page with the destination's name, the route changes, then it lifts away.
 * Reduced motion skips the curtain. Back/forward buttons navigate normally.
 */
export function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const pending = useRef<string | null>(null);

  const go = useCallback(
    (href: string, name: string) => {
      const [path, hash] = href.split("#");
      const samePage = (path || "/") === pathname;
      if (samePage) {
        // Same page: just scroll to the section.
        if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (reduce) {
        router.push(href);
        return;
      }
      pending.current = href;
      setLabel(name);
      setPhase("cover");
      window.setTimeout(() => router.push(href, { scroll: false }), COVER_MS);
    },
    [pathname, reduce, router],
  );

  useEffect(() => {
    setNavigate(go);
    return () => setNavigate(undefined);
  }, [go]);

  // The new route has rendered: put the page where it belongs, then lift the curtain.
  useEffect(() => {
    if (!pending.current) return;
    const hash = pending.current.split("#")[1];
    pending.current = null;
    const t1 = window.setTimeout(() => {
      jumpTo(hash);
      setPhase("reveal");
    }, 120);
    const t2 = window.setTimeout(() => setPhase("idle"), 120 + 800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  return (
    <Ctx.Provider value={go}>
      {children}
      <AnimatePresence>
        {phase !== "idle" && (
          <motion.div
            key="curtain"
            aria-hidden
            initial={{ y: "100%" }}
            animate={{ y: phase === "cover" ? "0%" : "-100%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: phase === "cover" ? COVER_MS / 1000 : 0.75, ease }}
            className="fixed inset-0 z-95 flex items-center justify-center bg-night text-porcelain"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: phase === "cover" ? 1 : 0, y: phase === "cover" ? 0 : -24 }}
              transition={{ duration: 0.45, delay: phase === "cover" ? 0.2 : 0, ease: [0.25, 1, 0.5, 1] }}
              className="flex flex-col items-center gap-4"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-night-muted uppercase">
                <span className="dot-live" />
                {label === "Home" ? "Back to" : "Case study"}
              </span>
              <span className="text-[clamp(3rem,9vw,7.5rem)] leading-none font-semibold tracking-[-0.05em]">{label}</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

/** A Next link that goes through the curtain on a plain left click; new-tab clicks behave normally. */
export function TransitionLink({
  href,
  label,
  children,
  ...rest
}: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string; label: string }) {
  const go = useContext(Ctx);
  return (
    <Link
      href={href}
      onClick={(e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        go(href, label);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
