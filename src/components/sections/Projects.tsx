"use client";

import { profile, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/components/Icons";
import ScreensFolder from "@/components/ScreensFolder";
import VideoFrame from "@/components/VideoFrame";
import { TransitionLink } from "@/components/PageTransition";
import { caseStudies } from "@/data/caseStudies";
import DrawLine from "@/components/motion/DrawLine";
import Reveal from "@/components/motion/Reveal";
import Scramble from "@/components/motion/Scramble";
import SplitWords from "@/components/motion/SplitWords";
import SwapArrow from "@/components/motion/SwapArrow";
import Tag from "@/components/motion/Tag";

type Project = (typeof projects)[number];

/** An earlier build: its screens folder on the left, a compact write-up on the right. */
function EarlierRow({ p }: { p: Project }) {
  const shots = [p.image, ...(p.gallery ?? [])];
  return (
    <li
      style={p.accent ? ({ "--p": p.accent } as React.CSSProperties) : undefined}
      className="proj grid items-center gap-8 border-b border-hairline py-10 last:border-b-0 sm:py-14 md:py-16 lg:grid-cols-12 lg:gap-x-12"
    >
      <div className="min-w-0 lg:col-span-6">
        <ScreensFolder compact title={p.title} live={p.live} shots={shots} />
      </div>

      <Reveal className="flex flex-col lg:col-span-6 lg:pl-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-steel">
          <span className="text-(--p)">{p.earlier?.year}</span>
          <span aria-hidden>·</span>
          <span>{p.subtitle}</span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <h4 className="text-[clamp(1.9rem,3vw,2.6rem)] leading-none font-semibold tracking-[-0.045em]">{p.title}</h4>
          {p.earlier?.team && <span className="proof">{p.earlier.team}</span>}
        </div>
        <p className="mt-5 leading-relaxed text-graphite">{p.description}</p>
        {p.earlier?.part && (
          <p className="mt-5 grid grid-cols-[1.1rem_1fr] leading-relaxed text-graphite">
            <span aria-hidden className="mt-[0.75em] h-px w-2.5 bg-(--p)" />
            <span>
              <span className="font-medium text-ink">My part: </span>
              {p.earlier.part}
            </span>
          </p>
        )}
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live demo`} className="btn btn-ink">
            Live demo
            <SwapArrow />
          </a>
          <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code`} className="btn btn-line">
            <GithubIcon size={15} />
            Source
          </a>
        </div>
        {p.note && <p className="mt-4 font-mono text-[11px] leading-relaxed text-steel">{p.note}</p>}
      </Reveal>
    </li>
  );
}

/** Slug of the project's case study, if it has one. */
const studyOf = (title: string) => caseStudies.find((c) => c.project === title)?.slug;

const featured = projects.filter((p) => !p.earlier);
const earlier = projects.filter((p) => p.earlier);
const years = earlier.map((p) => Number(p.earlier?.year)).filter(Boolean);
const earlierYears =
  Math.min(...years) === Math.max(...years) ? String(years[0]) : `${Math.min(...years)}–${Math.max(...years)}`;

export default function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-20 md:py-32">
      <div className="shell">
        <header className="flex flex-col justify-between gap-8 pb-10 sm:pb-12 md:flex-row md:items-end md:pb-16">
          <div>
            <Tag>Projects</Tag>
            <h2 className="h-section mt-6">
              <SplitWords text="Selected full-stack projects." accent={["full-stack"]} />
            </h2>
          </div>
          <Reveal className="flex flex-col gap-4 md:items-end">
            <p className="max-w-xs text-graphite md:text-right">
              End-to-end builds, from an AI document assistant to full e-commerce — each one live, with code on GitHub.
            </p>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <GithubIcon size={15} />
              All repositories
            </a>
          </Reveal>
        </header>
        <DrawLine />

        <ol>
          {featured.map((p, i) => (
            <li
              key={p.title}
              style={p.accent ? ({ "--p": p.accent } as React.CSSProperties) : undefined}
              className="proj grid gap-8 border-b border-hairline py-10 sm:py-14 md:py-20 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10"
            >
              <div className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-start-1">
                <ScreensFolder title={p.title} live={p.live} shots={[p.image, ...(p.gallery ?? [])]} />
              </div>

              <Reveal className="flex flex-col lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
                <div className="flex items-center justify-between gap-4 font-mono text-xs text-steel">
                  <Scramble text={String(i + 1).padStart(2, "0")} />
                  <span className="text-right">{p.subtitle}</span>
                </div>
                {p.proof && (
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="At a glance">
                    {p.proof.map((fact, k) => (
                      <li key={fact} className="proof">
                        {k === 0 && <span aria-hidden className="dot-live" />}
                        {fact}
                      </li>
                    ))}
                  </ul>
                )}
                <h3
                  className={cn(
                    "text-[clamp(2.2rem,4vw,3.4rem)] leading-none font-semibold tracking-[-0.045em]",
                    p.proof ? "mt-4" : "mt-5",
                  )}
                >
                  {p.title}
                </h3>
                <p className="mt-6 leading-relaxed text-graphite">{p.description}</p>
                {p.highlights && (
                  <div className="mt-6">
                    <p className="font-mono text-[11px] tracking-[0.12em] text-steel uppercase">How it works</p>
                    <ul className="mt-3 space-y-2.5">
                      {p.highlights.map((h) => (
                        <li
                          key={h}
                          className="grid grid-cols-[1.1rem_1fr] text-base leading-relaxed text-graphite lg:text-[15px]"
                        >
                          <span aria-hidden className="mt-[0.7em] h-px w-2.5 bg-(--p)" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tech.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                    Live demo
                    <SwapArrow />
                  </a>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                    <GithubIcon size={15} />
                    Source
                  </a>
                  {studyOf(p.title) && (
                    <TransitionLink
                      href={`/work/${studyOf(p.title)}/`}
                      label={p.title}
                      className="group inline-flex items-center gap-1.5 px-2 text-[15px] font-medium text-graphite transition-colors hover:text-ink touch:min-h-11"
                    >
                      <span className="link-u">Read the case study</span>
                      <SwapArrow dir="right" size={14} />
                    </TransitionLink>
                  )}
                </div>
                {p.note && <p className="mt-4 font-mono text-[11px] leading-relaxed text-steel">{p.note}</p>}
              </Reveal>

              {p.video && (
                <div className="min-w-0 lg:col-span-7 lg:col-start-6 lg:row-start-2">
                  <VideoFrame p={p} video={p.video} />
                </div>
              )}
            </li>
          ))}
        </ol>

        {earlier.length > 0 && (
          <div className="pt-16 sm:pt-20 md:pt-28">
            <header className="flex flex-col justify-between gap-6 pb-4 md:flex-row md:items-end">
              <div>
                <Tag>Earlier projects</Tag>
                <h3 className="mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] font-semibold tracking-[-0.04em]">
                  Where it started.
                </h3>
              </div>
              <Reveal>
                <p className="max-w-sm text-graphite md:text-right">
                  {String(earlier.length).padStart(2, "0")} builds from {earlierYears}, before the work above. Each folder holds the
                  screens.
                </p>
              </Reveal>
            </header>
            <DrawLine />
            <ul>
              {earlier.map((p) => (
                <EarlierRow key={p.title} p={p} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
