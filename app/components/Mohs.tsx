"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Check, FileArrowUp, Globe } from "@phosphor-icons/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { splitWords, restoreWords, afterLangHold } from "@/lib/textReveal";
import { useUI } from "./UIProvider";
import MohsMap from "./MohsMap";
import { t, fmtPrice } from "@/lib/i18n";
import { PRICE_META } from "@/lib/data";

const PT_ROWS = [0, 1, 3, 4]; // PRICE_META.mohs indices shown in the home ptable

export function Dropzone({ compact = false }: { compact?: boolean }) {
  const { book, lang } = useUI();
  const L = t(lang);
  const [file, setFile] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  return (
    <label className={`drop ${over ? "over" : ""} ${file ? "done" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files[0]; if (f) setFile(f.name); }}
      onClick={(e) => { if (file) { e.preventDefault(); book("mohs", { file }); } }}>
      <input type="file" className="vh-file" accept=".pdf,image/*" onChange={(e) => e.target.files?.[0] && setFile(e.target.files[0].name)} />
      <span className="pi">{file ? <Check size={24} weight="bold" /> : <FileArrowUp size={24} />}</span>
      <span style={{ flex: 1 }}><b>{file ?? L.mohs.drop.q}</b>
        <p>{file ? L.mohs.drop.ready : compact ? L.mohs.drop.short : L.mohs.drop.long}</p></span>
      <span className="btn btn-a btn-sm">{file ? L.mohs.drop.pickBtn : L.mohs.drop.pickFile}</span>
    </label>
  );
}

export default function Mohs() {
  const { lang } = useUI();
  const L = t(lang);
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [layer, setLayer] = useState(0);
  const cur = useRef({ s: -1, l: -1 });
  const prevStep = useRef(-1);

  useGSAP(() => {
    const q = gsap.utils.selector(root);

    const build = () => {
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 1 } });
      tl.from(q(".rg"), { drawSVG: "0%", stagger: 0.15, duration: 1.2 }, 0)
        .from(q(".ax"), { drawSVG: "50% 50%", duration: 1 }, 0)
        // marker dot scans the rim and decelerates onto quadrant II (cells found there)
        .to(q(".sweep"), { rotation: 495, svgOrigin: "120 120", ease: "power3.out", duration: 4.2 }, 0)
        .to([q(".q1"), q(".q2")], { opacity: 1, duration: 0.6 }, 0.9)
        .to(q(".q2"), { opacity: 0, duration: 0.8 }, 4)
        .to(q(".q1"), { opacity: 0, duration: 0.8 }, 6.6)
        .to(q(".sweep"), { opacity: 0, duration: 0.6 }, 6.6)
        .to(q(".clean"), { opacity: 1, duration: 0.8 }, 6.8)
        .to(q(".ok"), { opacity: 1, duration: 0.5 }, 7.3)
        .from(q(".okp"), { drawSVG: "0%", duration: 0.8 }, 7.4);
      return tl;
    };
    const onUpdate = (p: number) => {
      const s = Math.min(4, Math.floor(p * 5.2));
      const l = p < 0.42 ? 0 : p < 0.7 ? 1 : 2;
      if (s !== cur.current.s) { cur.current.s = s; setStep(s); }
      if (l !== cur.current.l) { cur.current.l = l; setLayer(l); }
    };
    // the layer animation never autoplays: it is always scrubbed by scroll.
    // desktop: the whole pin block fills the viewport while scrubbing;
    // small screens: the map + caption pin centered.
    const mm = gsap.matchMedia();
    mm.add("(min-width: 821px)", () => {
      const tl = build();
      gsap.timeline({ scrollTrigger: { trigger: q(".mohs-pin")[0], start: () => `top ${document.querySelector(".hdr")?.getBoundingClientRect().height ?? 74}px`, end: "+=2600", pin: true, anticipatePin: 1, scrub: 0.8, onUpdate: (st) => onUpdate(st.progress) } }).add(tl);
    });
    mm.add("(max-width: 820px)", () => {
      const tl = build();
      gsap.timeline({ scrollTrigger: { trigger: q(".map-pin")[0], start: "center center", end: "+=1600", pin: true, pinType: "transform", scrub: 0.8, anticipatePin: 1, onUpdate: (st) => onUpdate(st.progress) } }).add(tl);
    });
  }, { scope: root });

  // case-2 opt-out (steps-v has data-reveal="off"): pinned-step copy replays on
  // the step's own clock with the shared splitter. Plain opacity only — NEVER
  // autoAlpha (visibility would fight the global no-invisible-copy audit).
  // cleanup runs on every step change, on unmount and on locale remount
  // (LangView), which is the contract's "restore on step AND locale change".
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const prev = prevStep.current;
    prevStep.current = step;
    const els = Array.from(root.current!.querySelectorAll<HTMLElement>(".stepv")); // scoped, not global
    if (prev >= 0 && prev !== step && els[prev]) {
      ["b", "p"].forEach((sel) => {
        const el = els[prev].querySelector<HTMLElement>(sel);
        if (el) restoreWords(el);
      });
    }
    const curEl = els[step];
    if (!curEl) return;
    ["b", "p"].forEach((sel) => {
      const el = curEl.querySelector<HTMLElement>(sel);
      if (!el) return;
      restoreWords(el); // idempotent; clears a previous replay mid-tween
      const play = () => {
        const words = splitWords(el);
        if (!words.length) return;
        gsap.fromTo(words,
          { opacity: 0, y: 14, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "power3.out", stagger: 0.028, clearProps: "transform,filter", overwrite: true,
            onComplete: () => el.setAttribute("data-reveal-state", "revealed") });
      };
      // Locale change: step copy stays WHOLE until the strict hold expires.
      afterLangHold(() => { if (el.isConnected) play(); });
    });
    return () => {
      els.forEach((e) => {
        const b = e.querySelector<HTMLElement>("b"); if (b) restoreWords(b);
        const p = e.querySelector<HTMLElement>("p"); if (p) restoreWords(p);
      });
    };
  }, { scope: root, dependencies: [step] });

  return (
    <section ref={root} id="mohs" className="mohs" aria-labelledby="mohs-h">
      <div className="wrap mohs-pin">
        <div>
          <h2 id="mohs-h" className="h">{L.mohs.h2a} <em>{L.mohs.h2em}</em></h2>
          <p className="lead" style={{ marginTop: "1.2rem" }}>{L.mohs.lead}</p>
          <div className="steps-v" data-reveal="off">
            {L.mohs.steps.map((s, i) => (
              <div key={s.t} className={`stepv ${i <= step ? "on" : ""}`}>
                <b>{s.t} <span className="mono">{s.time}</span></b>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="map-pin">
            <div className="mapwrap"><MohsMap id="home" aria={L.mohs.mapAria} /><span className="layer-ix mono muted num">{L.common.layerIx(layer + 1, 3)}</span></div>
            <div className="layer-cap"><b>{L.mohs.caps[layer][0]}</b><span className="muted">{L.mohs.caps[layer][1]}</span></div>
          </div>
        </div>
      </div>
      <div className="wrap mohs-foot">
        <div className="card ptable">
          {L.mohs.ptable.map((nm, i) => (
            <div key={nm} className="pr2"><span>{nm}</span><b className="num">{fmtPrice(L, PRICE_META.mohs[PT_ROWS[i]])}</b></div>
          ))}
        </div>
        <div style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
          <Dropzone />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <span className="muted" style={{ display: "flex", gap: ".5rem", alignItems: "center", fontSize: ".92rem" }}><Globe size={18} /> {L.mohs.abroad}</span>
            <Link href="/mohs-hirurgija" className="btn btn-i btn-sm">{L.mohs.moreLink} <ArrowRight size={16} className="arr" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
