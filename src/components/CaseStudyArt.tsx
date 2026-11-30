/**
 * Small illustrations beside the text-only parts of a case study, one set per project.
 * They are decorative (hidden from screen readers; the section text says the same thing),
 * but every word in them is true to the product: real messages, real limits, real order of checks.
 */
import { CalendarDays, FileSpreadsheet, FolderOpen, Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type Pattern = "lines" | "dots" | "board";

/** The backdrop each case study uses behind its text-heavy sections. */
export const patternOf: Record<string, Pattern> = { collabdoc: "lines", askmypdf: "dots", trellis: "board" };

const shadow = "shadow-[0_24px_50px_-34px_rgb(17_17_17/0.45)]";
const label = "font-mono text-[10px] tracking-[0.14em] text-steel uppercase";

function Line({ w, className }: { w: string; className?: string }) {
  return <span className={cn("block h-1.5 rounded-full bg-mist", className)} style={{ width: w }} />;
}

function Window({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-hairline bg-paper", shadow)}>
      <div className="flex items-center gap-3 border-b border-hairline px-4 py-2.5">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-hairline" />
          <span className="size-2 rounded-full bg-hairline" />
          <span className="size-2 rounded-full bg-hairline" />
        </span>
        <span className="flex-1 truncate font-mono text-[10px] text-steel">{title}</span>
        {right}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

/* ── CollabDoc ─────────────────────────────────────────────────────────────── */

function Cursor({ name, className }: { name: string; className: string }) {
  return (
    <span className="relative inline-flex h-3 items-center">
      <span className={cn("h-3.5 w-0.5 motion-safe:animate-pulse", className)} />
      <span className={cn("absolute -top-4 left-0 rounded px-1 font-mono text-[8.5px] leading-tight text-white", className)}>
        {name}
      </span>
    </span>
  );
}

function CollabDocProblem() {
  return (
    <div className="max-w-sm">
      <p className={label}>The usual way</p>
      <div className="mt-3">
        <Window
          title="notes.doc"
          right={
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-red-600">
              <span className="size-1.5 rounded-full bg-red-500" />
              Offline
            </span>
          }
        >
          <div className="space-y-3 py-1">
            <Line w="88%" />
            <span className="flex items-center gap-1.5">
              <Line w="46%" />
              <Cursor name="Asha" className="bg-(--p)" />
              <Line w="26%" />
            </span>
            <span className="flex items-center gap-1.5">
              <Line w="62%" />
              <Cursor name="Ravi" className="bg-amber-500" />
            </span>
            <Line w="74%" />
          </div>
        </Window>
      </div>
      <div className={cn("relative -mt-4 ml-8 rounded-xl border border-red-200 bg-paper p-3.5", shadow)}>
        <p className="text-[13px] font-semibold text-ink">Your edits conflict with the server</p>
        <p className="mt-1 text-[12px] leading-snug text-steel">Someone changed this paragraph while you were offline.</p>
        <div className="mt-3 flex gap-2 font-mono text-[10px]">
          <span className="rounded-md border border-hairline px-2 py-1 text-graphite">Keep mine</span>
          <span className="rounded-md border border-hairline px-2 py-1 text-graphite">Keep theirs</span>
        </div>
      </div>
      <p className="mt-4 font-mono text-[10.5px] leading-relaxed text-steel">
        CollabDoc never asks. The CRDT keeps both edits.
      </p>
    </div>
  );
}

function CollabDocLesson() {
  const tint = "text-[color-mix(in_oklab,var(--p)_55%,white)]";
  return (
    <div className={cn("max-w-sm overflow-hidden rounded-2xl bg-night font-mono text-[11px] leading-relaxed", shadow)}>
      <div className="flex items-center gap-3 border-b border-night-line px-4 py-2.5">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </span>
        <span className="text-[10px] text-night-muted">production logs</span>
      </div>
      <div className="space-y-1 p-4 text-night-text">
        <p>
          <span className="text-red-400">✕</span> <span className="text-porcelain">Error: EMAXCONNSESSION</span>
        </p>
        <p className="text-night-muted"># every function opened its own Prisma pool</p>
        <p className="pt-3">
          <span className={tint}>+</span> DATABASE_URL=…?connection_limit=3
        </p>
        <p>
          <span className={tint}>+</span> a larger pool size
        </p>
        <p className="pt-3">
          <span className="text-green-400">✓</span> <span className="text-porcelain">pages load again</span>
        </p>
      </div>
    </div>
  );
}

/* ── AskMyPDF ──────────────────────────────────────────────────────────────── */

function Passage({ n, w }: { n: number; w: string }) {
  return (
    <span className="flex items-center gap-1.5 rounded-md bg-[color-mix(in_oklab,var(--p)_12%,transparent)] px-1.5 py-1">
      <span className="font-mono text-[9px] font-semibold text-(--p)">[{n}]</span>
      <span className="block h-1.5 rounded-full bg-[color-mix(in_oklab,var(--p)_35%,transparent)]" style={{ width: w }} />
    </span>
  );
}

function AskMyPdfProblem() {
  return (
    <div className="max-w-sm">
      <p className={label}>Answers with receipts</p>
      <div className="mt-3">
        <Window title="handbook.pdf">
          <div className="space-y-2.5 py-1">
            <Line w="84%" />
            <Passage n={1} w="70%" />
            <Line w="78%" />
            <Line w="58%" />
            <Passage n={2} w="54%" />
            <Line w="66%" />
          </div>
        </Window>
      </div>
      <div className={cn("relative -mt-4 ml-8 rounded-2xl border border-hairline bg-paper p-3.5", shadow)}>
        <div className="flex gap-2.5">
          <span className="grid size-6 shrink-0 place-items-center rounded-md bg-(--p) font-mono text-[9px] font-semibold text-white">
            AI
          </span>
          <div className="flex-1 space-y-2 pt-1">
            <Line w="92%" className="bg-hairline" />
            <Line w="70%" className="bg-hairline" />
            <div className="flex gap-1.5 pt-1 font-mono text-[9.5px] text-steel">
              <span className="rounded-full border border-hairline px-2 py-0.5">[1] 91% match</span>
              <span className="rounded-full border border-hairline px-2 py-0.5">[2] 86% match</span>
            </div>
          </div>
        </div>
      </div>
      <div className={cn("relative mt-2 ml-14 rounded-2xl border border-hairline bg-paper px-3.5 py-3", shadow)}>
        <p className="text-[12.5px] text-ink">I couldn&apos;t find that in this document.</p>
      </div>
      <p className="mt-4 font-mono text-[10.5px] leading-relaxed text-steel">
        No passage, no answer: a miss says so, with no sources.
      </p>
    </div>
  );
}

function AskMyPdfLesson() {
  const ticks = Array.from({ length: 11 }, (_, i) => i);
  return (
    <div className={cn("max-w-sm rounded-2xl border border-hairline bg-paper p-5", shadow)}>
      <p className={label}>Right after an upload</p>
      <div className="relative mt-8 h-10">
        {/* 3–10 s: when new vectors became searchable */}
        <span className="absolute inset-y-2 right-0 left-[30%] rounded-full bg-[color-mix(in_oklab,var(--p)_14%,transparent)]" />
        <span className="absolute -top-5 right-0 left-[30%] text-center font-mono text-[9.5px] text-(--p)">
          searchable after 3–10 s
        </span>
        <span className="absolute inset-x-0 top-1/2 h-px bg-hairline" />
        {ticks.map((t) => (
          <span
            key={t}
            className={cn(
              "absolute top-1/2 size-2 -translate-1/2 rounded-full",
              t < 6 ? "bg-steel/45" : t === 6 ? "size-3.5 bg-(--p) ring-4 ring-[color-mix(in_oklab,var(--p)_18%,transparent)]" : "bg-transparent",
            )}
            style={{ left: `${t * 10}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[9.5px] text-steel">
        <span>0 s</span>
        <span>a search every 1 s</span>
        <span>10 s</span>
      </div>
      <p className="mt-5 border-t border-hairline pt-4 font-mono text-[10.5px] leading-relaxed text-graphite">
        <span className="text-(--p)">waitUntilSearchable()</span> holds the upload&apos;s success until the document&apos;s own
        first vector comes back.
      </p>
    </div>
  );
}

/* ── Trellis ───────────────────────────────────────────────────────────────── */

const tools = [
  { Icon: FileSpreadsheet, name: "Spreadsheet", what: "the plan", spot: "left-0 top-0 -rotate-3" },
  { Icon: FolderOpen, name: "Drive", what: "the files", spot: "right-0 top-3 rotate-2" },
  { Icon: Mail, name: "Email", what: "the feedback", spot: "left-2 bottom-12 rotate-2" },
  { Icon: MessageCircle, name: "Chat", what: "the reminders", spot: "right-3 bottom-14 -rotate-2" },
  { Icon: CalendarDays, name: "Calendar", what: "the deadlines", spot: "left-1/2 bottom-0 -translate-x-1/2 rotate-1" },
];

function TrellisProblem() {
  return (
    <div className="max-w-sm">
      <p className={label}>Before Trellis</p>
      <div className="relative mt-3 h-72">
        <span
          aria-hidden
          className="absolute inset-[18%] rounded-full border border-dashed border-[color-mix(in_oklab,var(--p)_35%,transparent)]"
        />
        <span className="absolute top-1/2 left-1/2 w-40 -translate-1/2 rounded-2xl border border-[color-mix(in_oklab,var(--p)_40%,transparent)] bg-paper px-3 py-2.5 text-center text-[12.5px] leading-snug font-medium text-ink">
          Who approved this, and when?
        </span>
        {tools.map(({ Icon, name, what, spot }) => (
          <span
            key={name}
            className={cn("absolute flex items-center gap-2 rounded-xl border border-hairline bg-paper px-3 py-2", shadow, spot)}
          >
            <Icon size={15} className="text-steel" />
            <span className="leading-tight">
              <span className="block text-[12px] font-semibold text-ink">{name}</span>
              <span className="block font-mono text-[9.5px] text-steel">{what}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

const checks = [
  { step: "JWT", what: "who is calling" },
  { step: "Role", what: "review routes are supervisor-only" },
  { step: "Organization", what: "another organization's work → 404" },
  { step: "Ownership", what: "someone else's project → 403" },
  { step: "MongoDB", what: "15 models behind three workspaces" },
];

function TrellisPart() {
  return (
    <div className="max-w-sm">
      <p className={label}>Every request, in order</p>
      <ol className="relative mt-4 space-y-2.5 pl-6">
        <span aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-[color-mix(in_oklab,var(--p)_35%,transparent)]" />
        {checks.map((c, i) => (
          <li key={c.step} className={cn("relative rounded-xl border border-hairline bg-paper px-3.5 py-2.5", shadow)}>
            <span
              className={cn(
                "absolute top-1/2 -left-[22px] size-2.5 -translate-y-1/2 rounded-full ring-4 ring-porcelain",
                i === checks.length - 1 ? "bg-(--p)" : "bg-[color-mix(in_oklab,var(--p)_45%,white)]",
              )}
            />
            <span className="block text-[12.5px] font-semibold text-ink">{c.step}</span>
            <span className="block font-mono text-[10px] text-steel">{c.what}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── Lookups ───────────────────────────────────────────────────────────────── */

const problemArt: Record<string, () => React.JSX.Element> = {
  collabdoc: CollabDocProblem,
  askmypdf: AskMyPdfProblem,
  trellis: TrellisProblem,
};
const lessonArt: Record<string, () => React.JSX.Element> = { collabdoc: CollabDocLesson, askmypdf: AskMyPdfLesson };
const partArt: Record<string, () => React.JSX.Element> = { trellis: TrellisPart };

export function ProblemArt({ slug }: { slug: string }) {
  const Art = problemArt[slug];
  return Art ? <Art /> : null;
}
export function LessonArt({ slug }: { slug: string }) {
  const Art = lessonArt[slug];
  return Art ? <Art /> : null;
}
export function PartArt({ slug }: { slug: string }) {
  const Art = partArt[slug];
  return Art ? <Art /> : null;
}
