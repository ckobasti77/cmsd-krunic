"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";
import { gsap, SplitText, useGSAP, dirX } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import { ABCDE_META, MOLES, SERVICE_META } from "@/lib/data";
import { t, fmtPrice } from "@/lib/i18n";

const Z = 2.6; // dermoscope magnification

export default function Abcde() {
  const root = useRef<HTMLElement>(null);
  const ph = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const zimg = useRef<HTMLImageElement>(null);
  const movers = useRef<{ lx: gsap.QuickToFunc; ly: gsap.QuickToFunc; ix: gsap.QuickToFunc; iy: gsap.QuickToFunc } | null>(null);
  const [act, setAct] = useState(0);
  const [free, setFree] = useState(false);
  const { book, lang } = useUI();
  const L = t(lang);

  const place = useCallback((x: number, y: number) => {
    const m = movers.current, el = lens.current; if (!m || !el) return;
    const r = el.offsetWidth / 2;
    m.lx(x - r); m.ly(y - r); m.ix(-(x * Z - r)); m.iy(-(y * Z - r));
  }, []);
  const toMole = useCallback((i: number) => {
    const box = ph.current; if (!box) return;
    const [px, py] = MOLES[ABCDE_META[i]];
    place((px / 100) * box.offsetWidth, (py / 100) * box.offsetHeight);
  }, [place]);

  useGSAP(() => {
    const split = SplitText.create("#melanom .h2", { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 78%" } });
    gsap.from(".ab-ph", { clipPath: "inset(14% 10% 14% 10% round 24px)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".ab-ph", start: "top 85%" } });
    gsap.from(".ab-row", { autoAlpha: 0, x: dirX(30), stagger: 0.08, duration: 1, scrollTrigger: { trigger: ".ab-list", start: "top 85%" } });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = reduce ? 0.001 : 0.75, e = "power3";
    movers.current = {
      lx: gsap.quickTo(lens.current, "x", { duration: d, ease: e }), ly: gsap.quickTo(lens.current, "y", { duration: d, ease: e }),
      ix: gsap.quickTo(zimg.current, "x", { duration: d, ease: e }), iy: gsap.quickTo(zimg.current, "y", { duration: d, ease: e }),
    };
    if (!reduce) gsap.from(lens.current, { scale: 0, duration: 1.2, ease: "back.out(1.6)", scrollTrigger: { trigger: ".ab-ph", start: "top 60%" } });
    return () => split.revert();
  }, { scope: root });

  // keep the zoomed image the right size and the lens on its mole after resizes
  useEffect(() => {
    const box = ph.current; if (!box) return;
    const fit = () => { const w = box.offsetWidth; if (zimg.current) { zimg.current.style.width = w * Z + "px"; zimg.current.style.height = w * 0.75 * Z + "px"; } if (!free) toMole(act); };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(box);
    return () => ro.disconnect();
  }, [act, free, toMole]);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ph.current!.getBoundingClientRect();
    setFree(true); place(e.clientX - r.left, e.clientY - r.top);
  };
  const leave = () => { setFree(false); toMole(act); };

  return (
    <section ref={root} id="melanom" className="sec wrap" aria-labelledby="melanom-h">
      <div className="sh">
        <h2 id="melanom-h" className="h h2">{L.abcde.h2a} <em>{L.abcde.h2em}</em></h2>
        <p className="lead">{L.abcde.lead}</p>
      </div>
      <div className="ab">
        <div ref={ph} className="ab-ph" style={{ position: "relative", aspectRatio: "4 / 3", overflow: "hidden" }} onPointerMove={move} onPointerLeave={leave}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/moles.webp" alt={L.alt.moles} loading="lazy" />
          {MOLES.map(([x, y], i) => <span key={i} className={`mk ${ABCDE_META[act] === i ? "on" : ""}`} style={{ left: `${x}%`, top: `${y}%` }} aria-hidden />)}
          <div ref={lens} className="dlens" style={{ position: "absolute", overflow: "hidden" }} aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={zimg} src="/img/moles.webp" alt="" style={{ position: "absolute", left: 0, top: 0, maxWidth: "none" }} />
            <svg viewBox="0 0 100 100" className="dl-ret"><circle cx="50" cy="50" r="49" fill="none" stroke="#fff" strokeWidth="1" opacity=".9" /><path d="M50 8v10M50 82v10M8 50h10M82 50h10" stroke="#fff" strokeWidth="1" /><circle cx="50" cy="50" r="13" fill="none" stroke="#fff" strokeWidth=".8" strokeDasharray="2 3" /></svg>
          </div>
          <div className="ab-tag mono"><MagnifyingGlass size={14} /> {free ? L.abcde.lensFree : `${L.abcde.items[act].l}${L.common.mid}${L.abcde.items[act].t}`}</div>
        </div>
        <div>
          <div className="ab-list" role="list">
            {L.abcde.items.map((x, i) => (
              <button key={x.l} role="listitem" className={`ab-row ${i === act ? "on" : ""}`} onMouseEnter={() => setAct(i)} onFocus={() => setAct(i)} onClick={() => setAct(i)}>
                <span className="L serif">{x.l}</span><span><b>{x.t}</b><small>{x.d}</small></span>
              </button>
            ))}
          </div>
          <p className="ab-note">{L.abcde.note}</p>
          <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginTop: "1.3rem" }}>
            <button className="btn btn-a" onClick={() => book("dermo")}>{L.services.items.dermo.n}{L.common.mid}{fmtPrice(L, SERVICE_META.dermo.p)} <ArrowRight size={18} className="arr" /></button>
            <a className="btn btn-o" href="#zdrava" onClick={() => window.dispatchEvent(new Event("cmsd:quiz"))}>{L.abcde.btnQuiz}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
