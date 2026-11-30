import { clsx, type ClassValue } from "clsx";
import type Lenis from "lenis";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Start delay for the CSS entrance classes (.enter, .enter-word, .enter-clip, .enter-pop). */
export function enterDelay(seconds: number) {
  return { "--d": `${seconds}s` } as React.CSSProperties;
}

let lenisInstance: Lenis | undefined;

export function setLenis(instance: Lenis | undefined) {
  lenisInstance = instance;
}

// Set by the page transition, so a section link on a case study page can go back to the home page.
let navigateFn: ((href: string, label: string) => void) | undefined;

export function setNavigate(fn: typeof navigateFn) {
  navigateFn = fn;
}

/** Go to another page through the page transition (a plain page load if it isn't ready). */
export function navigateTo(href: string, label: string) {
  if (navigateFn) navigateFn(href, label);
  else window.location.assign(href);
}

/** Smooth-scroll to a section id ("top" for page top), going through Lenis when it is active.
 *  When the section isn't on this page (a case study), it goes to the home page's section. */
export function scrollToId(id: string) {
  const target = id === "top" ? 0 : document.getElementById(id);
  if (target === null) {
    navigateFn?.(`/#${id}`, "Home");
    return;
  }
  if (lenisInstance) {
    // Lenis already honours each section's scroll-margin-top (4.5rem, under the fixed navbar).
    lenisInstance.scrollTo(target, { duration: 1.4 });
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

/** Jump without animation: to a section after a page change, or to the top. */
export function jumpTo(id?: string) {
  const el = id ? document.getElementById(id) : null;
  if (lenisInstance) lenisInstance.scrollTo(el ?? 0, { immediate: true, force: true });
  else if (el) el.scrollIntoView();
  else window.scrollTo(0, 0);
}
