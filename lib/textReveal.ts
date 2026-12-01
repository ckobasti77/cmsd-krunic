"use client";
import { useEffect, createElement } from "react";
import { gsap } from "@/lib/gsap";
import { TEXT_REVEAL, candidateSelector, skipSelector, OFF_SELECTOR, COUNTER_SELECTOR } from "@/constants/textRevealConfig";

export const isReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Split el's text IN PLACE into inline word spans. The ORIGINAL text node is
 * MOVED into the first word span of each text run — never cloned — so React
 * keeps working text handles. Marks el data-reveal-state="pending" +
 * data-no-translate. Idempotent. Returns the word elements in DOM order.
 * Works on any element (also the case-2 callers: Hero, Mohs steps).
 * Splitting is whitespace-only (`/\s+/`): Arabic word shaping survives, words
 * are never char-split, and word spans are inline (never flex items).
 */
export function splitWords(el: HTMLElement): HTMLElement[] {
  if (el.dataset.revealState) return Array.from(el.querySelectorAll<HTMLElement>(".reveal-word"));
  const runs: Text[] = [];
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = walk.nextNode())) {
    const t = n as Text;
    if (t.nodeValue && t.nodeValue.trim() && !t.parentElement?.closest(".reveal-word")) runs.push(t);
  }
  for (const t of runs) {
    const parent = t.parentNode!;
    const ref = t.nextSibling; // capture BEFORE detaching t
    const text = t.nodeValue as string;
    const frag = document.createDocumentFragment();
    let originalPlaced = false;
    for (const part of text.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); continue; }
      const w = document.createElement("span");
      w.className = "reveal-word";
      if (!originalPlaced) { w.appendChild(t); originalPlaced = true; } // MOVE the original node
      else w.appendChild(document.createTextNode(part));
      frag.appendChild(w);
    }
    parent.insertBefore(frag, ref);
  }
  el.setAttribute("data-reveal-state", "pending");
  el.setAttribute("data-no-translate", "");
  return Array.from(el.querySelectorAll<HTMLElement>(".reveal-word"));
}

/** Re-merge word spans back into plain (adjacent) text nodes; drop attributes.
 * Kills in-flight word/block tweens first: a pending tween's onComplete must
 * not re-stamp data-reveal-state="revealed" on an element we just restored
 * (that would make the scan skip it and the fresh text would never re-reveal). */
export function restoreWords(el: HTMLElement): void {
  gsap.killTweensOf(el);
  el.querySelectorAll<HTMLElement>(".reveal-word").forEach((w) => {
    gsap.killTweensOf(w);
    const parent = w.parentNode;
    if (!parent) return;
    while (w.firstChild) parent.insertBefore(w.firstChild, w);
    parent.removeChild(w);
  });
  el.normalize(); // re-merge into whole text nodes
  el.removeAttribute("data-reveal-state");
  el.removeAttribute("data-no-translate");
}

export function restoreAll(): void {
  document.querySelectorAll<HTMLElement>("[data-reveal-state]").forEach(restoreWords);
}

const shuffled = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);

function revealWords(el: HTMLElement) {
  const words = splitWords(el);
  if (!words.length) { el.setAttribute("data-reveal-state", "revealed"); return; }
  const order = TEXT_REVEAL.order === "random" ? shuffled(words) : words;
  gsap.fromTo(order,
    { opacity: 0, y: TEXT_REVEAL.yPx, filter: `blur(${TEXT_REVEAL.blurPx}px)` },
    {
      opacity: 1, y: 0, filter: "blur(0px)",
      duration: TEXT_REVEAL.duration, ease: TEXT_REVEAL.ease, stagger: TEXT_REVEAL.stagger,
      onComplete: () => {
        el.setAttribute("data-reveal-state", "revealed");
        gsap.set(words, { clearProps: "transform,filter" }); // opacity stays inline 1
      },
    },
  );
}

function revealBlock(el: HTMLElement) {
  el.setAttribute("data-reveal-state", "pending");
  gsap.fromTo(el, { opacity: 0 }, {
    opacity: 1, duration: TEXT_REVEAL.duration * 1.4, ease: TEXT_REVEAL.ease,
    onComplete: () => el.setAttribute("data-reveal-state", "revealed"),
  });
}

function inFlexBox(el: HTMLElement): boolean {
  const re = /^(inline-)?(flex|grid)/;
  const own = getComputedStyle(el).display;
  const parentDisp = el.parentElement ? getComputedStyle(el.parentElement).display : "";
  return re.test(own) || re.test(parentDisp);
}

function reveal(el: HTMLElement) {
  if (isReducedMotion()) { el.setAttribute("data-reveal-state", "revealed"); return; }
  const words = (el.textContent || "").trim().match(/\S+/g) || [];
  if (!words.length) { el.setAttribute("data-reveal-state", "revealed"); return; }
  const isCounterHost = !!el.closest(COUNTER_SELECTOR) || el.matches(COUNTER_SELECTOR);
  if (isCounterHost || words.length > TEXT_REVEAL.maxWords || inFlexBox(el)) revealBlock(el);
  else revealWords(el);
}

/** Mount ONCE in app/layout.tsx after {children}. Renders nothing.
 * NOTE: file stays `.ts` (contract) — no JSX; createElement instead. */
export default function TextRevealGlobal() {
  return createElement(TextRevealRuntime);
}

function TextRevealRuntime() {
  useEffect(() => {
    if (isReducedMotion()) return; // no split, no observer; CSS never hides
    let io: IntersectionObserver | null = null;
    let raf = 0;
    const scan = () => {
      io ??= new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io!.unobserve(e.target);
          reveal(e.target as HTMLElement);
        }),
        { rootMargin: `0px 0px -${Math.round(TEXT_REVEAL.enterRatio * 100)}% 0px` },
      );
      document.querySelectorAll<HTMLElement>(candidateSelector).forEach((el) => {
        if (el.hasAttribute("data-reveal-state")) return;
        if (el.closest("[data-reveal-state]")) return; // an ancestor already owns this text
        if (el.closest(OFF_SELECTOR) || el.closest(skipSelector) || el.matches(skipSelector)) return;
        if (el.closest(".reveal-word")) return;
        if (!(el.textContent || "").trim()) return;
        io!.observe(el); // each candidate fires ONCE (unobserve on hit)
      });
    };
    const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); };
    schedule();
    const mo = new MutationObserver(schedule); // LangView remounts, route changes, slots
    mo.observe(document.body, { childList: true, subtree: true });
    const onRoute = () => schedule();
    window.addEventListener("cmsd:route", onRoute); // fired by Header
    return () => {
      mo.disconnect(); io?.disconnect(); cancelAnimationFrame(raf);
      window.removeEventListener("cmsd:route", onRoute);
    };
  }, []);
  return null;
}
