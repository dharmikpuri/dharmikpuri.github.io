"use client";

import Image from "next/image";
import { experience, facts, profile } from "@/data/portfolio";
import { cn, enterDelay, scrollToId } from "@/lib/utils";
import DrawLine from "@/components/motion/DrawLine";
import Odometer from "@/components/motion/Odometer";
import SplitWords from "@/components/motion/SplitWords";
import SwapArrow from "@/components/motion/SwapArrow";

// The hero's entrances are CSS (globals.css, .enter*), so the first screen shows before JavaScript loads.
function Fade({ delay, children, className }: { delay: number; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("enter", className)} style={enterDelay(delay)}>
      {children}
    </div>
  );
}

/** Round "open to work" stamp on the photo's corner; its ring of text turns slowly. Goes to Contact. */
function OpenBadge() {
  return (
    <button
      type="button"
      onClick={() => scrollToId("contact")}
      aria-label="Open to work, full-time and freelance. Go to contact"
      style={enterDelay(1.1)}
      className="enter-pop group absolute bottom-8 -left-12 size-24 md:-bottom-8 md:-left-14 md:size-32"
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-[spin_22s_linear_infinite]" aria-hidden>
        <defs>
          <path id="open-badge-ring" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <circle cx="60" cy="60" r="59" fill="var(--color-ink)" />
        <text fill="var(--color-porcelain)" fontSize="9.6" fontFamily="var(--font-geist-mono)" letterSpacing="1.4">
          <textPath href="#open-badge-ring" textLength="282" lengthAdjust="spacing">
            OPEN TO WORK ✳ FULL-TIME &amp; FREELANCE ✳
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-9 place-items-center rounded-full bg-ember text-ink transition-transform duration-500 ease-out-expo group-hover:scale-115 md:size-11">
          <SwapArrow dir="down" size={15} />
        </span>
      </span>
    </button>
  );
}

// Borders for the facts strip: 2 columns on phones, 4 from md up.
const factCell = [
  "border-b md:border-b-0",
  "border-b border-l pl-5 md:border-b-0 md:pl-6",
  "md:border-l md:pl-6",
  "border-l pl-5 md:pl-6",
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-12 md:pt-36 md:pb-20">
      {/* Column guides — the faint grid the page is built on */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="shell grid h-full grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="border-l border-hairline/60 last:border-r" />
          ))}
        </div>
      </div>

      <div className="shell relative">
        <Fade
          delay={0.05}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.08em] text-steel uppercase"
        >
          <span className="text-ink">{profile.name}</span>
          <span>{profile.role}</span>
          <span className="hidden sm:inline">
            {profile.location} · {profile.timezone}
          </span>
          <span className="inline-flex items-center gap-2 text-ember-deep">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-ember" />
            Open to work · {profile.availabilityShort}
          </span>
        </Fade>

        {/* Phones: photo centred above the headline. md up: text and photo side by side. */}
        <div className="mt-8 grid gap-8 md:mt-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <h1 className="h-display text-[clamp(2.75rem,6.4vw,6.2rem)]">
              <SplitWords immediate delay={0.1} text={profile.headline} accent={["scalable"]} />
            </h1>

            <Fade delay={0.55}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-graphite md:text-[1.2rem]">
                Software Engineer working across the full stack and AI, with nearly 2 years of experience building and scaling
                SaaS platforms and CRM systems with the MERN stack and Next.js — most recently at <span className="text-ink">Sogofy Biz Tech</span> (
                {experience.start} – {experience.end}).
              </p>
            </Fade>

            <Fade delay={0.7} className="mt-9 flex flex-wrap items-center gap-3">
              <button onClick={() => scrollToId("experience")} className="btn btn-ink">
                See my work
                <SwapArrow dir="right" />
              </button>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                Résumé (PDF)
                <SwapArrow dir="down" size={15} />
              </a>
              <button
                onClick={() => scrollToId("contact")}
                className="group ml-1 inline-flex items-center gap-1.5 text-[15px] font-medium text-graphite transition-colors hover:text-ink touch:-my-3 touch:py-3"
              >
                <span className="link-u">or start a freelance project</span>
                <SwapArrow size={14} />
              </button>
            </Fade>
          </div>

          {/* The badge sits outside the figure: the figure's clip-path reveal would cut it off. */}
          <div className="relative z-10 order-first mx-auto w-[180px] sm:w-[200px] md:order-none md:col-span-4 md:mx-0 md:w-full md:justify-self-end md:pt-2">
          <figure className="frame enter-clip" style={enterDelay(0.3)}>
            <div className="relative aspect-[4/5] overflow-hidden bg-mist">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                // In the first screen at every width, so it loads straight away.
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 240px, 200px"
                // A slight zoom keeps the face well framed and trims the photo's bottom edge.
                className="origin-top scale-[1.07] object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[11px] text-steel">
              <span>{profile.location}</span>
              <span>{profile.timezone}</span>
            </figcaption>
          </figure>
          <OpenBadge />
          </div>
        </div>

        {/* The name runs behind the photo: big, faint, never in the way of the headline. */}
        <div aria-hidden className="pointer-events-none relative -mt-4 overflow-hidden select-none md:-mt-24">
          <div className="marquee-track [animation-duration:60s]">
            {[0, 1].map((copy) => (
              <span
                key={copy}
                className="shrink-0 pr-[0.35em] text-[clamp(4rem,12vw,11.5rem)] leading-[0.95] font-semibold tracking-tighter whitespace-nowrap text-ink/6"
              >
                Dharmik Puri Goswami — Software Engineer —
              </span>
            ))}
          </div>
        </div>

        {/* Quick facts — the 5-second read */}
        <div className="mt-12 md:mt-24">
          <DrawLine delay={0.6} />
          <Fade delay={0.9} className="grid grid-cols-2 md:grid-cols-4">
            {facts.map((f, i) => (
              <div key={f.label} className={cn("border-hairline py-6 pr-4", factCell[i])}>
                <p className="text-[clamp(1.9rem,3.4vw,2.8rem)] leading-none font-semibold tracking-[-0.04em]">
                  <Odometer value={f.value} delay={0.5 + i * 0.1} />
                </p>
                <p className="mt-2 text-base text-steel md:text-sm">{f.label}</p>
              </div>
            ))}
          </Fade>
        </div>
      </div>
    </section>
  );
}
