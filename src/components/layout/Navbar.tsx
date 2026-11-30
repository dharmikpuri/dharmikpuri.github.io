"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { cn, navigateTo, scrollToId } from "@/lib/utils";
import SwapArrow from "@/components/motion/SwapArrow";

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    // Which section sits under the middle of the viewport.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["home", ...navItems.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    // Switch the bar to its dark treatment while it overlaps a dark section
    // (the observed band is the top ~6% of the viewport, where the bar sits).
    const under = new Set<Element>();
    const dark = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? under.add(e.target) : under.delete(e.target)));
        setOnDark(under.size > 0);
      },
      { rootMargin: "0px 0px -94% 0px" },
    );
    document.querySelectorAll("[data-theme='dark']").forEach((el) => dark.observe(el));

    return () => {
      io.disconnect();
      dark.disconnect();
    };
  }, []);

  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // While the mobile menu is open: lock scrolling, make the page behind it inert,
  // keep Tab inside the menu and its toggle, and close on Escape or when the screen grows to md.
  useEffect(() => {
    if (!open) return;
    const behind = [document.querySelector("main"), document.querySelector("footer")];
    document.documentElement.style.overflow = "hidden";
    behind.forEach((el) => el && (el.inert = true));

    const focusables = () =>
      [toggleRef.current, ...(menuRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])].filter(
        (el): el is HTMLElement => !!el,
      );
    menuRef.current?.querySelector<HTMLElement>("button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        items.at(-1)?.focus();
      } else if (!e.shiftKey && (i === -1 || i === items.length - 1)) {
        e.preventDefault();
        items[0]?.focus();
      }
    };
    const md = window.matchMedia("(min-width: 768px)");
    const onResize = () => md.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    md.addEventListener("change", onResize);

    return () => {
      document.documentElement.style.overflow = "";
      behind.forEach((el) => el && (el.inert = false));
      document.removeEventListener("keydown", onKey);
      md.removeEventListener("change", onResize);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  };

  // The name goes back to the top on the home page, and to the home page from a case study.
  const onHome = usePathname() === "/";
  const goHome = () => {
    if (onHome) return go("top");
    setOpen(false);
    navigateTo("/", "Home");
  };

  const dark = onDark && !open;

  return (
    <>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-70 h-0.5 origin-left bg-ember" style={{ scaleX: progress }} />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-60 transition-colors duration-500",
          scrolled && !open && (dark ? "bg-night/80 backdrop-blur-xl" : "bg-porcelain/80 backdrop-blur-xl"),
          scrolled && !open && (dark ? "border-b border-night-line" : "border-b border-hairline"),
        )}
      >
        <nav aria-label="Primary" className={cn("shell flex h-16 items-center justify-between gap-6", dark ? "text-porcelain" : "text-ink")}>
          <button
            onClick={goHome}
            className="group flex items-baseline gap-3 text-left touch:-my-3 touch:py-3"
            aria-label={onHome ? "Back to top" : "Go to the home page"}
          >
            <span className="text-[15px] font-semibold tracking-tight whitespace-nowrap">{profile.name}</span>
            <span className={cn("hidden font-mono text-[11px] lg:inline", dark ? "text-night-muted" : "text-steel")}>
              {profile.role}
            </span>
          </button>

          <ul className="hidden items-center gap-5 md:flex lg:gap-7">
            {navItems.map((item, i) => (
              <li key={item.id}>
                <button
                  onClick={() => go(item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "group flex items-baseline justify-center gap-1.5 text-[14px] transition-colors duration-300 touch:-my-3 touch:min-w-11 touch:py-3",
                    active === item.id
                      ? dark ? "text-porcelain" : "text-ink"
                      : dark ? "text-night-text hover:text-porcelain" : "text-steel hover:text-ink",
                  )}
                >
                  <span className={cn("hidden font-mono text-[10px] lg:inline", active === item.id ? "text-ember" : "opacity-60")}>0{i + 1}</span>
                  <span className="relative">
                    {item.label}
                    {/* One underline that glides between links as the active section changes */}
                    {active === item.id && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-1.5 h-px bg-ember"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("btn hidden py-2.5! sm:inline-flex touch:py-3!", dark ? "btn-ember" : "btn-ink")}
            >
              Résumé
              <SwapArrow dir="down" size={15} />
            </a>
            <button
              ref={toggleRef}
              onClick={() => setOpen((o) => !o)}
              className={cn(
                "flex h-11 items-center gap-2.5 rounded-full border px-4 text-sm md:hidden",
                dark ? "border-white/20" : "border-ink/15",
              )}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {/* Two-line hamburger that folds into an X */}
              <span aria-hidden className="relative h-2.5 w-4">
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-px bg-current transition-transform duration-300",
                    open && "translate-y-[4.5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-300",
                    open && "translate-y-[-4.5px] -rotate-45",
                  )}
                />
              </span>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-porcelain px-4 pt-24 pb-8 sm:px-6 md:hidden"
          >
            <ul className="flex-1 border-t border-hairline">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  className="border-b border-hairline"
                >
                  <button onClick={() => go(item.id)} className="flex w-full items-center justify-between py-5 text-left">
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-steel">0{i + 1}</span>
                      <span className={cn("text-3xl font-semibold tracking-tight", active === item.id && "text-ember-deep")}>
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight size={20} className="text-steel" />
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="space-y-4">
              <a href={`mailto:${profile.email}`} className="block py-3 font-mono text-sm text-graphite">
                {profile.email}
              </a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ink w-full">
                Download résumé
                <ArrowDownToLine size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
