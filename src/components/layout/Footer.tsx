"use client";

import { ArrowUp } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { scrollToId } from "@/lib/utils";
import DrawLine from "@/components/motion/DrawLine";
import Reveal from "@/components/motion/Reveal";

const BAND = ["Open to work", "Full-time & freelance"];

/** The ember strip above the footer. The moving copy is decorative; the sentence is read once. */
function OpenToWorkBand() {
  const half = Array.from({ length: 4 }, () => BAND).flat();
  return (
    <div className="marquee overflow-hidden bg-ember pt-3.5 pb-11 text-ink md:pt-4 md:pb-14">
      <p className="sr-only">Open to work: full-time and freelance.</p>
      <div aria-hidden className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {half.map((t, k) => (
              <span
                key={k}
                className="flex items-center text-[clamp(1.05rem,2.3vw,1.7rem)] font-semibold tracking-[-0.02em] whitespace-nowrap uppercase"
              >
                {t}
                <span className="mx-5 font-serif text-[1.1em] font-normal md:mx-8">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <>
      <div className="bg-night">
        <OpenToWorkBand />
      </div>
      {/* The footer rises over the band on rounded corners. */}
      <footer
        data-theme="dark"
        className="relative -mt-8 rounded-t-[28px] bg-night pb-8 text-porcelain md:-mt-10 md:rounded-t-[44px]"
      >
        <div className="shell pt-14 md:pt-16">
          <div className="grid gap-10 md:grid-cols-12">
            <nav aria-label="Footer" className="md:col-span-3">
              <p className="font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">Index</p>
              <ul className="mt-4 space-y-2 touch:space-y-0">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToId(item.id)}
                      className="link-u text-night-text hover:text-porcelain touch:inline-block touch:min-w-11 touch:py-2.5 touch:text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="md:col-span-3">
              <p className="font-mono text-[11px] tracking-[0.12em] text-night-muted uppercase">Elsewhere</p>
              <ul className="mt-4 space-y-2 touch:space-y-0">
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-u text-night-text hover:text-porcelain touch:inline-block touch:min-w-11 touch:py-2.5 touch:text-left"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-u text-night-text hover:text-porcelain touch:inline-block touch:min-w-11 touch:py-2.5 touch:text-left"
                  >
                    WhatsApp ↗
                  </a>
                </li>
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-u text-night-text hover:text-porcelain touch:inline-block touch:min-w-11 touch:py-2.5 touch:text-left"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-u text-night-text hover:text-porcelain touch:inline-block touch:min-w-11 touch:py-2.5 touch:text-left"
                  >
                    Résumé (PDF) ↗
                  </a>
                </li>
              </ul>
            </div>
            <div className="flex items-start md:col-span-6 md:justify-end">
              <button
                onClick={() => scrollToId("top")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm transition-colors hover:border-ember hover:bg-ember hover:text-ink"
              >
                Back to top
                <ArrowUp size={15} />
              </button>
            </div>
          </div>

          <Reveal y={30}>
            <p
              aria-hidden
              className="frame mt-20 text-[clamp(2.4rem,8.6vw,8.4rem)] leading-[0.9] font-semibold tracking-[-0.055em] select-none"
            >
              Dharmik Puri <span className="accent text-ember">Goswami</span>
            </p>
          </Reveal>

          <DrawLine className="mt-10 bg-white/20" />
          <div className="flex pt-6 font-mono text-[11px] text-night-muted">
            <span className="flex items-center gap-2.5">
              <span aria-hidden className="dot-live" />© {new Date().getFullYear()} {profile.name}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
