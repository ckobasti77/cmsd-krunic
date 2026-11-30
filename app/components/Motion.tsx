"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/*
 * Site-wide interaction layer (one listener, event delegation):
 *  - .btn: fill wipes in from the side the pointer entered (--hx/--hy)
 *  - .btn-a / .btn-i / .mag: magnetic pull toward the pointer (CSS `translate`, so :active scale still works)
 *  - .tilt: soft 3D tilt toward the pointer (--rx/--ry)
 *  - top scroll-progress bar
 * Fine pointers only; nothing runs with prefers-reduced-motion.
 */
export default function Motion() {
  const bar = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let mag: HTMLElement | null = null, tilt: HTMLElement | null = null;

    const release = (el: HTMLElement | null, kind: "mag" | "tilt") => {
      if (!el) return;
      if (kind === "mag") gsap.to(el, { "--mx": "0px", "--my": "0px", duration: 0.9, ease: "elastic.out(1, 0.45)" });
      else gsap.to(el, { "--rx": "0deg", "--ry": "0deg", duration: 0.8, ease: "power3.out" });
    };
    const move = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const btn = t?.closest<HTMLElement>(".btn");
      if (btn) {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--hx", `${((e.clientX - r.left) / r.width) * 100}%`);
        btn.style.setProperty("--hy", `${((e.clientY - r.top) / r.height) * 100}%`);
      }
      const m = t?.closest<HTMLElement>(".btn-a, .btn-i, .mag") ?? null;
      if (m !== mag) { release(mag, "mag"); mag = m; }
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        gsap.to(m, { "--mx": `${dx * 0.22}px`, "--my": `${dy * 0.35}px`, duration: 0.45, ease: "power3.out" });
      }
      const k = t?.closest<HTMLElement>(".tilt") ?? null;
      if (k !== tilt) { release(tilt, "tilt"); tilt = k; }
      if (k) {
        const r = k.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(k, { "--rx": `${-py * 6}deg`, "--ry": `${px * 8}deg`, duration: 0.5, ease: "power3.out" });
      }
    };
    const out = (e: PointerEvent) => { if (!e.relatedTarget) { release(mag, "mag"); release(tilt, "tilt"); mag = tilt = null; } };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", out);
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", out); };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => gsap.set(bar.current, { scaleX: s.progress }) });
    const r = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { st.kill(); window.clearTimeout(r); };
  }, [path]);

  return <div ref={bar} className="sprog" aria-hidden />;
}
