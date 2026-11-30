"use client";

import { useId, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { Project } from "@/data/portfolio";

/** Walkthrough video in the same browser frame. Not a link: video controls can't live inside an <a>. */
export default function VideoFrame({
  p,
  video,
}: {
  p: Pick<Project, "title" | "live">;
  video: NonNullable<Project["video"]>;
}) {
  const descId = useId();
  const [playing, setPlaying] = useState(false);
  // Browsers fetch a poster straight away, wherever the video is. Set it only once the video is near the screen,
  // so the three posters don't load with the first screen.
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { once: true, margin: "800px 0px" });
  return (
    <motion.figure
      ref={ref}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-60px" }}
      className="frame frame-p relative block rounded-2xl border border-hairline bg-paper p-2.5 md:p-3"
    >
      <div className="flex items-center gap-2 px-2 pb-2.5 md:pb-3">
        <span className="size-2 rounded-full bg-hairline" />
        <span className="size-2 rounded-full bg-hairline" />
        <span className="size-2 rounded-full bg-hairline" />
        <a
          href={p.live}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-3 truncate font-mono text-[11px] text-steel transition-colors hover:text-ember-deep touch:-my-3.5 touch:py-3.5"
        >
          {new URL(p.live).host}
        </a>
        <span className="ml-auto shrink-0 font-mono text-[11px] text-steel">Walkthrough · {video.duration}</span>
      </div>
      <motion.div
        variants={{ hidden: { clipPath: "inset(0 0 100% 0)" }, shown: { clipPath: "inset(0 0 0% 0)" } }}
        transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
        data-cursor={playing ? undefined : "Play"}
        className="relative aspect-video overflow-hidden rounded-xl bg-mist"
      >
        <video
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          controls
          preload="none"
          playsInline
          poster={near ? video.poster : undefined}
          aria-label={`${p.title} walkthrough video`}
          aria-describedby={descId}
          className="absolute inset-0 size-full object-cover"
        >
          <source src={video.src} type="video/mp4" />
        </video>
      </motion.div>
      <figcaption id={descId} className="sr-only">
        {video.description}
      </figcaption>
    </motion.figure>
  );
}
