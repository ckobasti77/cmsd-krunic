"use client";
import { useEffect, createElement } from "react";
import { gsap } from "@/lib/gsap";
import { TEXT_REVEAL, candidateSelector, skipSelector, OFF_SELECTOR, COUNTER_SELECTOR } from "@/constants/textRevealConfig";

export const isReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- locale-switch hold -------------------------------------------------------
// setLang mutates documentElement.lang synchronously, then commits the swap.
// The contract's strict window (~+250ms after a switch) must contain ZERO
// .reveal-word: the text stays whole while the new locale paints, then
// re-reveals. Module-scope clock so EVERY splitter — the engine scan and the
// case-2 Hero/Mohs effects that run at commit — obeys the same hold.
const HOLD_MS = 400;
// Canonical hold clock on `window`, NOT a module global: dev-mode bundlers
// (Turbopack) can ship this module twice across chunks, and then the clock
// armed by the runtime and the clock read by Hero/Mohs are different copies.
const holdGet = (): number => (window as unknown as { __cmsdLangHold?: number }).__cmsdLangHold || 0;
const holdSet = (v: number) => { (window as unknown as { __cmsdLangHold?: number }).__cmsdLangHold = v; };
export const langHoldRemaining = () => (typeof window === "undefined" ? 0 : Math.max(0, holdGet() - performance.now()));
/** Run `run` once the hold is over (immediately if none). Returns a cancel fn. */
export function afterLangHold(run: () => void): () => void {
  const ms = langHoldRemaining();
  if (ms <= 0) { run(); return () => {}; }
  const id = window.setTimeout(run, ms);
  return () => window.clearTimeout(id);
}
function installLangWatch(): void {
  const el = document.documentElement;
  let seen = el.lang;
  new MutationObserver(() => {
    if (el.lang !== seen) { seen = el.lang; holdSet(performance.now() + HOLD_MS); }
  }).observe(el, { attributes: true, attributeFilter: ["lang"] });
}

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
      if (!originalPlaced) { t.nodeValue = part; w.appendChild(t); originalPlaced = true; } // MOVE (and shrink) the original node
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
    installLangWatch(); // module clock feeds every splitter, reduced-motion too
    if (isReducedMotion()) return; // no split, no gate; CSS never hides
    // Deterministic gate, NO IntersectionObserver: ancestor clip-path wipes
    // (e.g. gsap.from(".check", {clipPath}) ) starve IO — a word clipped out
    // never reports intersecting — and fast scrolls can outrun the wipe,
    // leaving copy hidden forever. A rect check against the enter line cannot
    // lie: getBoundingClientRect ignores clipping and tweens.
    let raf = 0;
    let holdTimer = 0;
    const waiting = new Set<HTMLElement>();
    // Strict window after a locale switch: text stays whole, claims/reveals
    // pause, one scan is armed for the moment the hold expires.
    const armHold = () => {
      const remaining = langHoldRemaining();
      if (remaining <= 0) return false;
      if (!holdTimer) holdTimer = window.setTimeout(() => { holdTimer = 0; schedule(true); }, remaining + 50);
      return true;
    };
    const linePassed = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      if (r.height <= 0) return false;
      // at max scroll, content stranded below the enter line can never "pass"
      // it — reveal it instead of hiding it forever
      const atDocBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      return atDocBottom || r.top < window.innerHeight * (1 - TEXT_REVEAL.enterRatio);
    };
    const checkWaiting = () => {
      if (armHold()) return;
      for (const el of Array.from(waiting)) {
        if (!el.isConnected) { waiting.delete(el); continue; }
        if (linePassed(el)) { waiting.delete(el); reveal(el); }
      }
    };
    const scan = () => {
      if (armHold()) return;
      checkWaiting();
      document.querySelectorAll<HTMLElement>(candidateSelector).forEach((el) => {
        if (el.hasAttribute("data-reveal-state") || waiting.has(el)) return;
        if (el.closest("[data-reveal-state]")) return; // an ancestor already owns this text
        if (el.closest(OFF_SELECTOR) || el.closest(skipSelector) || el.matches(skipSelector)) return;
        if (el.closest(".reveal-word")) return;
        if (!(el.textContent || "").trim()) return;
        if (linePassed(el)) reveal(el);
        else waiting.add(el);
      });
    };
    // scroll: only re-check the (small) waiting set; DOM mutations/routes: full scan
    const schedule = (full: boolean) => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { raf = 0; if (full) scan(); else checkWaiting(); });
    };
    const onScroll = () => schedule(false);
    const onFull = () => schedule(true);
    schedule(true);
    const mo = new MutationObserver(onFull); // LangView remounts, route changes, slots
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("cmsd:route", onFull); // fired by Header
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      mo.disconnect(); cancelAnimationFrame(raf); clearTimeout(holdTimer); waiting.clear();
      window.removeEventListener("cmsd:route", onFull);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return null;
}
