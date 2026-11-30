"use client";
import { useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import { BEAUTY_KEYS, BEAUTY_META } from "@/lib/data";
import { t, fmtPrice } from "@/lib/i18n";
import { firstFree, useDays } from "@/lib/slots";
import { dayShort } from "@/lib/locale";
import { tabKeys } from "@/lib/tabkeys";

function Face({ zones }: { zones: number[] }) {
  const z = (i: number) => (zones.includes(i) ? 1 : 0.08);
  return (
    <svg viewBox="0 0 360 440" className="face" aria-hidden>
      <defs><pattern id="fh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#C2386A" strokeWidth="1.6" strokeOpacity=".8" /></pattern></defs>
      <path className="fl" d="M180 30 C 96 30 64 108 66 190 C 68 290 112 372 150 396 C 168 406 192 406 210 396 C 248 372 292 290 294 190 C 296 108 264 30 180 30 Z" fill="#fff" stroke="#203888" strokeWidth="1.6" />
      <g className="zone" style={{ opacity: z(0) }}><path d="M98 92 C 140 70 220 70 262 92 L 262 128 C 220 112 140 112 98 128 Z" fill="url(#fh)" stroke="#C2386A" strokeWidth="1.2" /></g>
      <g className="zone" style={{ opacity: z(1) }}><path d="M164 150 L196 150 L192 186 L168 186 Z" fill="url(#fh)" stroke="#C2386A" strokeWidth="1.2" /></g>
      <g className="zone" style={{ opacity: z(2) }}><ellipse cx="262" cy="198" rx="13" ry="20" fill="url(#fh)" stroke="#C2386A" strokeWidth="1.2" /><ellipse cx="98" cy="198" rx="13" ry="20" fill="url(#fh)" stroke="#C2386A" strokeWidth="1.2" /></g>
      <g className="zone" style={{ opacity: z(3) }}><ellipse cx="236" cy="262" rx="30" ry="24" fill="url(#fh)" stroke="#C2386A" strokeWidth="1.2" /><ellipse cx="124" cy="262" rx="30" ry="24" fill="url(#fh)" stroke="#C2386A" strokeWidth="1.2" /></g>
      <g className="zone" style={{ opacity: z(4) }}><path d="M146 312 C 164 300 196 300 214 312 C 196 330 164 330 146 312 Z" fill="url(#fh)" stroke="#C2386A" strokeWidth="1.2" /></g>
      <path className="fl" d="M112 152 C 128 140 150 142 160 150" fill="none" stroke="#203888" strokeWidth="2" />
      <path className="fl" d="M248 152 C 232 140 210 142 200 150" fill="none" stroke="#203888" strokeWidth="2" />
      <path className="fl" d="M118 196 C 132 186 148 186 160 196 C 148 204 132 204 118 196 Z" fill="none" stroke="#203888" strokeWidth="1.5" />
      <path className="fl" d="M242 196 C 228 186 212 186 200 196 C 212 204 228 204 242 196 Z" fill="none" stroke="#203888" strokeWidth="1.5" />
      <path className="fl" d="M180 200 L 172 262 C 176 268 184 268 188 262" fill="none" stroke="#203888" strokeWidth="1.5" />
      <path className="fl" d="M148 312 C 164 322 196 322 212 312" fill="none" stroke="#203888" strokeWidth="1.6" />
    </svg>
  );
}

export default function Beauty() {
  const root = useRef<HTMLElement>(null);
  const { book, lang } = useUI();
  const days = useDays();
  const [bi, setBi] = useState(0);
  const [bo, setBo] = useState(0);
  const [rem, setRem] = useState(true);
  const L = t(lang);
  const bk = BEAUTY_KEYS[bi], T = L.beauty[bk], TM = BEAUTY_META[bi];
  const f = days.length ? firstFree(days, bk === "blefaroplastika" ? "zz" : "ma", 1)[0] : null;

  useGSAP(() => {
    const split = SplitText.create("#lepa .h2", { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 78%" } });
    gsap.from(".face .fl", { drawSVG: "0%", duration: 2.2, stagger: 0.08, ease: "power2.inOut", scrollTrigger: { trigger: ".face", start: "top 80%" } });
    gsap.from(".bk", { autoAlpha: 0, y: 40, duration: 1.2, scrollTrigger: { trigger: ".bk", start: "top 88%" } });
    return () => split.revert();
  }, { scope: root });
  const prev = useRef(0);
  useGSAP(() => {
    gsap.from(".bdesc > *", { autoAlpha: 0, y: 14, duration: 0.7, stagger: 0.05 });
    const imgs = gsap.utils.toArray<HTMLElement>(".bk-ph img");
    imgs.forEach((im, i) => gsap.set(im, { zIndex: i === bi ? 2 : i === prev.current ? 1 : 0, autoAlpha: i === bi || i === prev.current ? 1 : 0 }));
    if (prev.current !== bi && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(imgs[bi], { clipPath: "inset(0% 0% 0% 100%)", scale: 1.18 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.1, ease: "expo.inOut" });
    }
    prev.current = bi;
    gsap.fromTo(".face .zone", { scale: 0.96, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.8 });
  }, { scope: root, dependencies: [bi], revertOnUpdate: true });

  const oA = T.o[bo][0], oP = TM.o[bo];
  const pick = () => {
    const blef = bk === "blefaroplastika";
    const n = bk === "botoks" ? "Botoks lica, " + oA : bk === "redermalizacija" ? "Redermalizacija, " + oA.toLowerCase() : bk === "fileri" ? "Hijaluronski fileri 1 mL" : blef ? "Blefaroplastika, " + oA.toLowerCase() : oA;
    book({ g: blef ? "Kapci" : "Lepa koža", n, p: oP, d: bk === "botoks" ? "15 min" : blef ? "po dogovoru" : "30–45 min", docs: blef ? ["zz"] : ["ma"], note: Array.isArray(oP) ? "cena od" : blef ? "pre zahvata je obavezan pregled" : undefined });
  };

  return (
    <section ref={root} id="lepa" className="sec wrap" aria-labelledby="lepa-h">
      <div className="sh">
        <h2 id="lepa-h" className="h h2">Jasna cena <em>pre nego što pitate.</em></h2>
        <p className="lead">Hidratacija, tekstura, volumen i korekcija kapaka, posle stručne procene. Izaberite tretman i odmah vidite cenu i prvi slobodan termin.</p>
      </div>
      <div className="bg">
        <div>
          <div className="btabs" role="tablist" aria-label="Tretmani" onKeyDown={tabKeys(BEAUTY_KEYS.length, bi, (i) => { setBi(i); setBo(0); })}>
            {BEAUTY_KEYS.map((k, i) => <button key={k} role="tab" id={`bt-tab-${i}`} aria-selected={i === bi} aria-controls="bt-panel" tabIndex={i === bi ? 0 : -1} className={i === bi ? "on" : ""} onClick={() => { setBi(i); setBo(0); }}>{L.beauty[k].k}</button>)}
          </div>
          <div className="bstage">
            <Face zones={TM.zones} />
            <div className="bdesc" id="bt-panel" role="tabpanel" aria-labelledby={`bt-tab-${bi}`} tabIndex={0}>
              <h3 className="h">{T.h}</h3>
              <p>{T.p}</p>
              <div className="bfacts">
                {T.f.map(([a, b]) => <div key={a}><small>{a}</small><b>{b}</b></div>)}
                <div><small>Radi</small><b>{T.doc}</b></div>
                <div><small>Prvi termin</small><b className="num">{f ? `${dayShort(f.d, lang)}, ${f.t}` : "…"}</b></div>
              </div>
            </div>
          </div>
        </div>
        <div className="card bk lift">
          <div className="bk-ph">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {BEAUTY_KEYS.map((k, i) => <img key={k} src={BEAUTY_META[i].img} alt={i === bi ? `Ilustrativna fotografija: ${L.beauty[k].k.toLowerCase()}` : ""} aria-hidden={i !== bi} loading="lazy" />)}
            <span className="bk-cap mono">{T.k}</span>
          </div>
          <div className="mono muted">{T.o.length > 1 ? "Izaberite opciju" : "Cena"}</div>
          <div className="opts">
            {T.o.map(([a, b], i) => (
              <button key={a} className={`opt ${i === bo ? "on" : ""}`} onClick={() => setBo(i)}><span className="rad" /><span><b>{a}</b><small>{b}</small></span><em className="num">{fmtPrice(L, TM.o[i])}</em></button>
            ))}
          </div>
          <button className="tgl" onClick={() => setRem(!rem)} aria-pressed={rem}><span className={`sw ${rem ? "on" : ""}`} /><span><b>Podseti me za sledeći tretman</b><small>Javljamo se Viberom kad se približi vreme.</small></span></button>
          <button className="btn btn-a" style={{ width: "100%" }} onClick={pick}>Zakaži: {oA.toLowerCase()} <ArrowRight size={18} className="arr" /></button>
        </div>
      </div>
    </section>
  );
}
