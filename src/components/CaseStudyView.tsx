"use client";

import { Fragment } from "react";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/data/caseStudies";
import type { Project } from "@/data/portfolio";
import { cn, enterDelay } from "@/lib/utils";
import { GithubIcon } from "@/components/Icons";
import { TransitionLink } from "@/components/PageTransition";
import VideoFrame from "@/components/VideoFrame";
import DrawLine from "@/components/motion/DrawLine";
import Reveal from "@/components/motion/Reveal";
import SplitWords from "@/components/motion/SplitWords";
import SwapArrow from "@/components/motion/SwapArrow";
import Tag from "@/components/motion/Tag";
import { LessonArt, PartArt, ProblemArt, patternOf, type Pattern } from "@/components/CaseStudyArt";

/**
 * Numbered section: label on the left, heading and text on the right.
 * `aside` is an illustration under the label (after the text on small screens);
 * `pattern` draws the project's backdrop behind the section.
 */
function Block({
  n,
  label,
  heading,
  body,
  children,
  dark,
  aside,
  pattern,
}: {
  n: string;
  label: string;
  heading: string;
  body?: string[];
  children?: React.ReactNode;
  dark?: boolean;
  aside?: React.ReactNode;
  pattern?: Pattern;
}) {
  return (
    <section
      data-theme={dark ? "dark" : undefined}
      className={cn("relative py-16 sm:py-20 md:py-28", dark && "bg-night text-porcelain", pattern && "overflow-hidden")}
    >
      {pattern && <div aria-hidden className={cn("cs-pattern", `cs-${pattern}`)} />}
      <div className="shell relative">
        <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10", aside && "lg:grid-rows-[auto_1fr]")}>
          <div className="lg:col-span-4">
            <p className={cn("font-mono text-xs", dark ? "text-night-muted" : "text-steel")}>{n}</p>
            <Tag className={cn("mt-3", dark && "text-night-muted!")}>{label}</Tag>
          </div>
          {aside && (
            <Reveal delay={0.15} className="order-last mt-6 lg:order-0 lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:mt-0">
              <div aria-hidden>{aside}</div>
            </Reveal>
          )}
          <div className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
            <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
              {heading}
            </h2>
            {body && (
              <Reveal className="mt-6 max-w-2xl space-y-4">
                {body.map((p) => (
                  <p key={p} className={cn("text-lg leading-relaxed", dark ? "text-night-text" : "text-graphite")}>
                    {p}
                  </p>
                ))}
              </Reveal>
            )}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

function Node({
  title,
  lines,
  accent,
  className,
}: {
  title: string;
  lines: string[];
  accent?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-paper p-3 sm:p-5",
        accent ? "border-(--p) shadow-[0_20px_40px_-28px_var(--p)]" : "border-hairline",
        className,
      )}
    >
      <p className="text-sm font-semibold tracking-[-0.01em] sm:text-base">{title}</p>
      <ul className="mt-2 space-y-1 font-mono text-[10px] leading-snug text-steel sm:text-[11px]">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

function Wire({ label, vertical }: { label: string; vertical?: boolean }) {
  return (
    <div className={cn("flex items-center justify-center gap-2", vertical ? "flex-col py-2" : "flex-col px-1")}>
      <span aria-hidden className={cn("bg-(--p)", vertical ? "h-8 w-px" : "h-px w-full")} />
      <span className="text-center font-mono text-[9.5px] leading-tight text-steel sm:text-[10.5px]">{label}</span>
    </div>
  );
}

/** CollabDoc: browsers and the collab server on top, the app and Postgres below. */
function CollabDocDiagram() {
  return (
    <figure className="frame mt-12 rounded-3xl border border-hairline bg-mist/40 p-3 sm:p-6 md:mt-16 md:p-10">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-y-1 sm:gap-x-2">
        <Node title="Browsers" lines={["local Yjs document", "keeps editing offline"]} />
        <div className="w-16 sm:w-40">
          <Wire label="CRDT updates over WebSocket" />
        </div>
        <Node accent title="Collab server" lines={["Hocuspocus / Yjs", "checks the collab token", "viewers read-only"]} />

        <Wire vertical label="REST + auth" />
        <span />
        <Wire vertical label="merged state" />

        <Node title="Next.js app" lines={["UI and REST API", "roles, versions, AI", "issues the collab token"]} />
        <div className="w-16 sm:w-40">
          <Wire label="Prisma, caller id for RLS" />
        </div>
        <Node accent title="PostgreSQL" lines={["app tables + RLS", "CRDT state", "pgvector index"]} />
      </div>
      <figcaption className="mt-6 font-mono text-[11px] text-steel">
        The app and the collab server are separate processes and share one short-lived, role-scoped token.
      </figcaption>
    </figure>
  );
}

const chip = "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold sm:text-base";
const statuses = [
  { label: "To do", cls: "border-slate-200 bg-slate-100 text-slate-600" },
  { label: "In progress", cls: "border-blue-200 bg-blue-100 text-blue-700" },
  { label: "Submitted", cls: "border-amber-200 bg-amber-100 text-amber-700" },
];

/** Trellis: the six states, with the supervisor's gate between Submitted and the outcome. */
function TrellisDiagram() {
  return (
    <figure className="frame mt-12 rounded-3xl border border-hairline bg-mist/40 p-5 sm:p-8 md:mt-16 md:p-12">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-4">
        {statuses.map((s) => (
          <span key={s.label} className="flex items-center gap-3">
            <span className={cn(chip, s.cls)}>
              <span className="size-1.5 rounded-full bg-current" />
              {s.label}
            </span>
            <ArrowRight aria-hidden size={18} className="text-steel" />
          </span>
        ))}
        <span className="relative">
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.14em] whitespace-nowrap text-(--p) uppercase">
            Supervisor only
          </span>
          <span className={cn(chip, "border-violet-200 bg-violet-100 text-violet-700 ring-2 ring-(--p) ring-offset-4 ring-offset-mist")}>
            <span className="size-1.5 rounded-full bg-current" />
            Under review
          </span>
        </span>
        <ArrowRight aria-hidden size={18} className="text-steel" />
        <span className={cn(chip, "border-green-300 bg-green-100 text-green-700")}>
          <span className="size-1.5 rounded-full bg-current" />
          Approved
        </span>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
        <span className={cn(chip, "border-red-200 bg-red-100 text-red-700")}>
          <span className="size-1.5 rounded-full bg-current" />
          Revision needed
        </span>
        <span className="font-mono text-[11px] text-steel">↺ back to In progress, always with written feedback</span>
      </div>
      <figcaption className="mt-6 font-mono text-[11px] text-steel">
        Each submission is stored on its own, so every attempt keeps its feedback and timestamps.
      </figcaption>
    </figure>
  );
}

const ragLanes: { label: string; steps: { title: string; lines: string[]; accent?: boolean }[] }[] = [
  {
    label: "Index · once per PDF",
    steps: [
      { title: "Upload", lines: ["type, size, %PDF- header", "scanned PDFs turned away"] },
      { title: "Extract and chunk", lines: ["pdf-parse", "1,000 chars, 200 overlap"] },
      { title: "Embed", lines: ["gemini-embedding-2", "batches of 20"] },
      { title: "Atlas vector index", lines: ["3,072-dim vectors", "filter: user + document"], accent: true },
    ],
  },
  {
    label: "Ask · every question",
    steps: [
      { title: "Question", lines: ["embedded with the", "previous question"] },
      { title: "Vector search", lines: ["top 5 of 100 candidates", "only this user's document"] },
      { title: "Gemini", lines: ["answers from the 5 passages", "or says it isn't there"], accent: true },
      { title: "Answer + sources", lines: ["numbered passages", "with match scores"] },
    ],
  },
];

/** AskMyPDF: the indexing path and the question path, which meet at the vector index. */
function AskMyPdfDiagram() {
  return (
    <figure className="frame mt-12 space-y-8 rounded-3xl border border-hairline bg-mist/40 p-4 sm:p-6 md:mt-16 md:p-10">
      {ragLanes.map((lane) => (
        <div key={lane.label}>
          <p className="font-mono text-[11px] tracking-[0.12em] text-(--p) uppercase">{lane.label}</p>
          <div className="mt-3 grid gap-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-2">
            {lane.steps.map((s, i) => (
              <Fragment key={s.title}>
                {i > 0 && (
                  <span aria-hidden className="flex items-center justify-center text-(--p)">
                    <ArrowDown size={16} className="lg:hidden" />
                    <ArrowRight size={16} className="hidden lg:block" />
                  </span>
                )}
                <Node title={s.title} lines={s.lines} accent={s.accent} className="h-full" />
              </Fragment>
            ))}
          </div>
        </div>
      ))}
      <figcaption className="font-mono text-[11px] text-steel">
        Both paths meet at the vector index, and every search there is filtered to the asking user&apos;s document.
      </figcaption>
    </figure>
  );
}

const diagrams = { collabdoc: CollabDocDiagram, askmypdf: AskMyPdfDiagram, trellis: TrellisDiagram };

export default function CaseStudyView({
  study,
  project,
  index,
  next,
}: {
  study: CaseStudy;
  project: Project;
  index: number;
  next: { slug: string; title: string; kicker: string };
}) {
  const shots = [project.image, ...(project.gallery ?? [])];
  const Diagram = diagrams[study.approach.diagram];
  const pattern = patternOf[study.slug];
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <main style={project.accent ? ({ "--p": project.accent } as React.CSSProperties) : undefined} className="proj">
      {/* Header */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-16">
        <div className="shell">
          <div className="flex items-center justify-between gap-4 font-mono text-xs text-steel">
            <TransitionLink
              href="/#projects"
              label="Home"
              className="group inline-flex items-center gap-2 transition-colors hover:text-ink touch:-my-3 touch:py-3"
            >
              <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
              All work
            </TransitionLink>
            <span>Case study · {String(index + 1).padStart(2, "0")}</span>
          </div>

          <Tag className="mt-12 md:mt-16">{study.kicker}</Tag>
          <h1 className="h-display mt-6 text-[clamp(3.6rem,12vw,10.5rem)]">
            <SplitWords immediate delay={0.05} text={project.title} />
            <span className="text-(--p)">.</span>
          </h1>
          {/* First screen: CSS entrances, so a shared link shows its header before JavaScript loads. */}
          <div className="enter" style={enterDelay(0.25)}>
            <p className="mt-8 max-w-3xl text-xl leading-relaxed text-graphite md:text-2xl">{study.lead}</p>
          </div>

          <div className="enter mt-8 flex flex-wrap items-center gap-3" style={enterDelay(0.35)}>
            {project.proof && (
              <ul className="mr-2 flex flex-wrap gap-1.5" aria-label="At a glance">
                {project.proof.map((fact, k) => (
                  <li key={fact} className="proof">
                    {k === 0 && <span aria-hidden className="dot-live" />}
                    {fact}
                  </li>
                ))}
              </ul>
            )}
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
              Live demo
              <SwapArrow />
            </a>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
              <GithubIcon size={15} />
              Source
            </a>
          </div>

          <DrawLine className="mt-12 md:mt-16" delay={0.3} />
          <dl className="grid grid-cols-2 md:grid-cols-4">
            {study.facts.map((f, i) => (
              <div
                key={f.label}
                className={cn(
                  "border-hairline py-6 pr-4",
                  i % 2 === 1 && "border-l pl-5",
                  i < 2 && "border-b md:border-b-0",
                  i === 2 && "md:border-l md:pl-6",
                  i > 0 && "md:pl-6",
                )}
              >
                <dt className="font-mono text-[11px] tracking-[0.12em] text-steel uppercase">{f.label}</dt>
                <dd className="mt-2 text-base leading-snug font-medium md:text-lg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {project.video && (
        <section className="pb-8">
          <div className="shell">
            <VideoFrame p={project} video={project.video} />
          </div>
        </section>
      )}

      <Block
        n={num()}
        label="The problem"
        heading={study.problem.heading}
        body={study.problem.body}
        pattern={pattern}
        aside={<ProblemArt slug={study.slug} />}
      />

      <Block n={num()} label="The approach" heading={study.approach.heading} body={study.approach.body}>
        <Diagram />
      </Block>

      {study.part && (
        <Block
          n={num()}
          label="My part"
          heading={study.part.heading}
          body={study.part.body}
          pattern={pattern}
          aside={<PartArt slug={study.slug} />}
        >
          <Reveal className="mt-10 lg:ml-[calc(33.333%+1rem)]">
            <p className="font-mono text-[11px] tracking-[0.12em] text-steel uppercase">
              {study.part.chips.length} models I designed
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {study.part.chips.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </Block>
      )}

      <Block n={num()} label="Decisions" heading="The calls that shaped it.">
        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14">
          {study.decisions.map((d, i) => (
            <article
              key={d.title}
              className="frame-p relative overflow-hidden rounded-2xl border border-hairline bg-paper p-6 transition-colors md:p-8"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-2 -bottom-8 text-[8.5rem] leading-none font-semibold tracking-[-0.06em] text-(--p) opacity-[0.07] select-none"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="relative font-mono text-[11px] text-(--p)">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="relative mt-3 text-xl font-semibold tracking-[-0.02em]">{d.title}</h3>
              <p className="relative mt-3 leading-relaxed text-graphite">{d.why}</p>
            </article>
          ))}
        </Reveal>
      </Block>

      <Block dark n={num()} label="Proof" heading={study.proof.heading}>
        <Reveal className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-night-line md:mt-16 lg:grid-cols-4">
          {study.proof.items.map((item) => (
            <div key={item.label} className="bg-night-2 p-6 md:p-8">
              <p className="text-[clamp(2rem,3.6vw,3.4rem)] leading-none font-semibold tracking-[-0.045em] whitespace-nowrap">
                {item.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-night-text">{item.label}</p>
            </div>
          ))}
        </Reveal>
        {study.proof.note && <p className="mt-6 max-w-3xl font-mono text-[11px] leading-relaxed text-night-muted">{study.proof.note}</p>}
      </Block>

      {study.lesson && (
        <Block
          n={num()}
          label="Lesson"
          heading={study.lesson.heading}
          body={study.lesson.body}
          pattern={pattern}
          aside={<LessonArt slug={study.slug} />}
        />
      )}

      <Block n={num()} label="Screens" heading="The product, as it ships.">
        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-14">
          {shots.map((src, k) => (
            <figure key={src} className="rounded-2xl border border-hairline bg-paper p-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-mist">
                <Image
                  src={src}
                  alt={`${project.title} — screen ${k + 1} of ${shots.length}`}
                  fill
                  sizes="(min-width: 640px) 46vw, 92vw"
                  className="object-cover object-top"
                />
              </div>
            </figure>
          ))}
        </Reveal>
      </Block>

      {/* Next case study */}
      <section className="border-t border-hairline">
        <div className="shell">
          <TransitionLink
            href={`/work/${next.slug}/`}
            label={next.title}
            data-cursor="View"
            className="group flex flex-col gap-4 py-16 sm:flex-row sm:items-end sm:justify-between md:py-24"
          >
            <span>
              <span className="tag">Next case study</span>
              <span className="mt-5 block text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] font-semibold tracking-[-0.05em] transition-colors duration-500 group-hover:text-ember">
                {next.title}
              </span>
              <span className="mt-3 block text-graphite">{next.kicker}</span>
            </span>
            <span className="grid size-16 shrink-0 place-items-center rounded-full bg-ink text-porcelain transition-colors duration-500 group-hover:bg-ember group-hover:text-ink">
              <SwapArrow dir="right" size={22} />
            </span>
          </TransitionLink>
        </div>
      </section>
    </main>
  );
}
