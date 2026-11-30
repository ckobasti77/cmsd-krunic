"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, DrawSVGPlugin, Flip);
gsap.defaults({ ease: "expo.out", duration: 1.1 });

/*
 * Reveal safety net.
 * gsap.from() reads its END values from the element's current state. If an element is
 * still hidden when a from() is (re)created — React StrictMode double effects, Fast Refresh,
 * a re-run mid-animation — the tween animates hidden -> hidden and the content never shows.
 * Every from() in this app is a reveal into the element's natural state, so we rewrite it as
 * fromTo() with explicit natural end values. With prefers-reduced-motion, top-level reveals
 * are applied instantly (content visible, no motion).
 */
type V = gsap.TweenVars;
const SPECIAL = new Set(["duration", "delay", "ease", "stagger", "scrollTrigger", "repeat", "repeatDelay", "yoyo", "immediateRender", "overwrite", "id", "paused", "lazy", "callbackScope", "data", "onStart", "onComplete", "onUpdate", "onRepeat", "onReverseComplete", "onInterrupt"]);
const insetZero = (v: string) => v.replace(/inset\(([^)]*?)(\s+round[^)]*)?\)/, (_m, a: string, r?: string) => `inset(${a.trim().split(/\s+/).map(() => "0%").join(" ")}${r || ""})`);
function neutral(k: string, v: unknown): unknown {
  switch (k) {
    case "autoAlpha": case "opacity": case "scale": case "scaleX": case "scaleY": return 1;
    case "x": case "y": case "xPercent": case "yPercent": case "rotate": case "rotation": case "skewX": case "skewY": return 0;
    case "filter": return "blur(0px)";
    case "drawSVG": return "0% 100%";
    case "clipPath": return typeof v === "string" && v.startsWith("inset(") ? insetZero(v) : undefined;
    default: return undefined;
  }
}
function split(vars: V): { from: V; to: V } | null {
  const from: Record<string, unknown> = {}, to: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(vars)) {
    if (SPECIAL.has(k)) { to[k] = v; continue; }
    const n = neutral(k, v);
    if (n === undefined) return null; // unknown property: leave the original from() alone
    from[k] = v; to[k] = n;
  }
  if (to.immediateRender === undefined) to.immediateRender = true; // keep from() semantics
  return { from: from as V, to: to as V };
}
const CSSOF: Record<string, string> = { autoAlpha: "opacity,visibility", opacity: "opacity", filter: "filter", clipPath: "clipPath" };
const clearFor = (from: V) => [...new Set(Object.keys(from).map((k) => CSSOF[k] ?? (k === "drawSVG" ? "" : "transform")).filter(Boolean))].join(",");
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const g = gsap as unknown as { __safeFrom?: boolean };
if (!g.__safeFrom) {
  g.__safeFrom = true;
  const from0 = gsap.from.bind(gsap);
  gsap.from = ((targets: gsap.TweenTarget, vars: V) => {
    const s = split(vars);
    if (!s) return from0(targets, vars);
    const clear = clearFor(s.from);
    if (reduced()) {
      if (clear) return gsap.set(targets, { clearProps: clear });
      const set: Record<string, unknown> = {};
      for (const k of Object.keys(s.from)) set[k] = (s.to as Record<string, unknown>)[k];
      return gsap.set(targets, set);
    }
    // once a reveal finishes, hand the element back to CSS (so hovers / tilt keep working)
    const to = s.to as Record<string, unknown>;
    if (clear && to.clearProps === undefined && !(to.scrollTrigger as { scrub?: unknown } | undefined)?.scrub) to.clearProps = clear;
    return gsap.fromTo(targets, s.from, s.to);
  }) as typeof gsap.from;

  const TL = gsap.core.Timeline.prototype as unknown as {
    from: (t: gsap.TweenTarget, v: V, p?: gsap.Position) => gsap.core.Timeline;
    fromTo: (t: gsap.TweenTarget, f: V, v: V, p?: gsap.Position) => gsap.core.Timeline;
  };
  const tlFrom0 = TL.from;
  TL.from = function (this: gsap.core.Timeline, targets, vars, position) {
    const s = split(vars);
    return s ? TL.fromTo.call(this, targets, s.from, s.to, position) : tlFrom0.call(this, targets, vars, position);
  };
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, Flip, useGSAP };

// Entrance x-offsets must mirror in RTL. Safe to read here because setLang flips
// documentElement.dir synchronously (T1.2) before LangView remounts the children.
export const dirX = (v: number) => (typeof document !== "undefined" && document.documentElement.dir === "rtl" ? -v : v);
