"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { education, experience, freelance, profile } from "@/data/portfolio";
import { cn, scrollToId } from "@/lib/utils";
import Reveal from "@/components/motion/Reveal";
import Tag from "@/components/motion/Tag";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const color = useTransform(progress, range, ["#c4c2bb", "#111111"]);
  return (
    <motion.span style={{ color }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

/** The summary inks itself in as it moves through the viewport. */
function ReadingText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-[clamp(1.5rem,2.7vw,2.35rem)] leading-[1.25] font-medium tracking-[-0.025em]">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </span>
    </p>
  );
}

/** Who, where and whether I'm available, kept beside the text while it scrolls. */
function ProfileCard() {
  return (
    <div className="rounded-2xl border border-hairline bg-paper/80 p-5 shadow-[0_30px_60px_-45px_rgb(17_17_17/0.45)] backdrop-blur-md md:p-6">
      <div className="flex items-center gap-4">
        <span className="relative size-16 shrink-0 overflow-hidden rounded-full ring-1 ring-hairline">
          {/* Zoomed to the face: the portrait also shows the shoulders and folded arms. */}
          <Image src={profile.photo} alt="" fill sizes="64px" className="origin-[50%_17%] scale-[1.42] object-cover object-top" />
        </span>
        <span className="min-w-0">
          <span className="block text-lg leading-tight font-semibold tracking-[-0.02em]">{profile.name}</span>
          <span className="mt-1 block font-mono text-[11px] leading-snug text-steel">{profile.role}</span>
        </span>
      </div>
      <dl className="mt-5 divide-y divide-hairline border-t border-hairline text-sm">
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="font-mono text-[11px] tracking-[0.1em] text-steel uppercase">Based in</dt>
          <dd className="text-right font-medium">
            {profile.location} <span className="font-mono text-[11px] font-normal text-steel">· IST</span>
          </dd>
        </div>
        <div className="py-3">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="font-mono text-[11px] tracking-[0.1em] text-steel uppercase">Status</dt>
            <dd className="inline-flex items-center gap-2 font-medium">
              <span aria-hidden className="size-2 animate-pulse-soft rounded-full bg-ember" />
              Open to work
            </dd>
          </div>
          <p className="mt-1.5 text-[13px] leading-snug text-graphite">{profile.availability}</p>
        </div>
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => scrollToId("contact")} className="btn btn-ink px-4! py-2! text-sm touch:min-h-11">
          Get in touch
          <ArrowRight size={14} />
        </button>
        <a href={profile.resume} download className="btn btn-line px-4! py-2! text-sm touch:min-h-11">
          <ArrowDownToLine size={14} />
          Resume
        </a>
      </div>
    </div>
  );
}

const [degree, program] = education;
const steps = [
  { year: program.period.slice(4, 8), title: program.title.replace(" (Full Time)", ""), place: program.place, period: program.period },
  { year: degree.period.slice(4, 8), title: degree.title, focus: degree.focus, place: degree.place, period: degree.period },
  {
    year: experience.start.slice(-4),
    title: experience.role,
    // The three entries in experience.work: CRM, AI hiring, server management.
    focus: `${experience.work.length} platforms: CRM, AI hiring and server management`,
    place: experience.company,
    period: `${experience.start} – ${experience.end}`,
  },
  // Freelance since leaving Sogofy; the three projects (first commits May–July 2026) were built alongside.
  {
    year: freelance.start.slice(-4),
    title: freelance.role,
    focus: "4+ client websites, plus CollabDoc, AskMyPDF and Trellis",
    place: `${freelance.company} · ${freelance.location}`,
    period: `${freelance.start} · now`,
  },
  { year: degree.period.slice(-4), title: "Degree completes", place: degree.place, period: degree.period.split(" – ")[1], future: true },
];

/** How far the filled part of the rail runs, with the "now" marker at its tip; the rest leads on to 2027. */
const PROGRESS = 0.7;
const railEase = [0.25, 1, 0.5, 1] as const;

/** Education and work in order, from the bootcamp to the end of the degree. */
function Journey() {
  const pct = `${PROGRESS * 100}%`;
  // Driven by the whole list being on screen: the fills start at zero size, too small to observe themselves.
  const list = useRef<HTMLOListElement>(null);
  const shown = useInView(list, { once: true, margin: "-15% 0px" });
  return (
    <div className="mt-16 md:mt-24">
      <p className="font-mono text-[11px] tracking-[0.12em] text-steel uppercase">The path so far</p>
      <ol ref={list} className="relative mt-10 grid gap-8 lg:grid-cols-5 lg:gap-6">
        {/* Small screens: the rail runs down the left. Dashed track, then the filled part on top. */}
        <span aria-hidden className="absolute top-2 bottom-2 left-1.5 border-l border-dashed border-steel/45 lg:hidden" />
        <motion.span
          aria-hidden
          initial={{ scaleY: 0 }}
          animate={{ scaleY: shown ? 1 : 0 }}
          transition={{ duration: 1.4, ease: railEase }}
          className="absolute top-2 left-1.5 w-0.5 origin-top -translate-x-[0.5px] rounded-full bg-ember lg:hidden"
          style={{ height: `calc(${pct} - 8px)` }}
        />
        {/* From lg: the rail runs across the top, with a pulsing "now" marker where the fill ends. */}
        <span aria-hidden className="absolute top-1.5 right-0 left-0 hidden border-t border-dashed border-steel/45 lg:block" />
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          animate={{ scaleX: shown ? 1 : 0 }}
          transition={{ duration: 1.4, ease: railEase }}
          className="absolute top-[5px] left-0 hidden h-0.5 origin-left rounded-full bg-ember lg:block"
          style={{ width: pct }}
        />
        <motion.span
          aria-hidden
          initial={{ opacity: 0, scale: 0.6 }}
          animate={shown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          className="absolute top-1.5 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
          style={{ left: pct }}
        >
          <span className="relative grid size-5 place-items-center">
            <span className="absolute inset-0 rounded-full bg-ember/35 motion-safe:animate-ping" />
            <span className="size-3 rounded-full bg-ember ring-4 ring-porcelain" />
          </span>
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.16em] text-ember uppercase">
            Now
          </span>
        </motion.span>
        {steps.map((s, i) => (
          <li key={s.title} className="relative pl-8 lg:pt-10 lg:pl-0">
            <span
              aria-hidden
              className={cn(
                "absolute top-1 left-0 size-3.5 rounded-full border-2 lg:top-0",
                s.future ? "border-dashed border-steel/60 bg-porcelain" : "border-ember bg-ember",
              )}
            />
            <Reveal delay={0.1 + i * 0.08}>
              <p className={cn("text-[2rem] leading-none font-semibold tracking-[-0.04em]", s.future && "text-steel")}>{s.year}</p>
              <h3 className="mt-3 leading-snug font-semibold tracking-[-0.01em]">{s.title}</h3>
              {s.focus && <p className="mt-1 text-sm leading-snug text-ember-deep">{s.focus}</p>}
              <p className="mt-1.5 text-sm leading-snug text-graphite">{s.place}</p>
              <p className="mt-1 font-mono text-[11px] text-steel">{s.period}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-12%", "18%"]);

  return (
    <section ref={ref} id="about" className="relative overflow-hidden py-12 sm:py-20 md:py-32">
      {/* Backdrop: a warm glow that drifts with the scroll, a cooler one opposite, and a dot grid that fades out. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          style={{ y: glowY }}
          className="absolute -top-32 -right-40 size-[44rem] rounded-full bg-[radial-gradient(circle,var(--color-ember-soft)_0%,transparent_62%)]"
        />
        <div className="absolute -bottom-56 -left-48 size-[40rem] rounded-full bg-[radial-gradient(circle,var(--color-mist)_0%,transparent_65%)]" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgb(17 17 17 / 0.09) 1px, transparent 1.5px)",
            backgroundSize: "24px 24px",
            maskImage: "radial-gradient(ellipse 65% 60% at 68% 35%, #000 10%, transparent 72%)",
          }}
        />
      </div>

      <div className="shell relative">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Tag>About</Tag>
            <Reveal delay={0.1} className="mt-8">
              <ProfileCard />
            </Reveal>
          </div>
          <div className="lg:col-span-8 lg:pt-12">
            <ReadingText text={profile.summary} />
          </div>
        </div>
        <Journey />
      </div>
    </section>
  );
}
