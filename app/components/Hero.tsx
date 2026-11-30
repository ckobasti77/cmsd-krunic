"use client";
import { useRef } from "react";
import { ArrowRight, LockSimple, Microscope, Scan, SealCheck, Sparkle } from "@phosphor-icons/react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import { t } from "@/lib/i18n";
import { firstFree, useDays, DN } from "@/lib/slots";

const MN = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"];
const DLONG = ["Nedelja", "Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak", "Subota"];
const ICONS = [Scan, Microscope, Sparkle, LockSimple];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { book, lang } = useUI();
  const L = t(lang);
  const days = useDays();
  const free = days.length ? firstFree(days, "ma", 3) : [];
  const f0 = free[0];
  const same = f0 ? free.filter((x) => x.d === f0.d) : [];

  const go = (i: number) => () => {
    if (i === 0) { document.getElementById("zdrava")?.scrollIntoView({ behavior: "smooth" }); window.dispatchEvent(new Event("cmsd:quiz")); }
    if (i === 1) document.getElementById("mohs")?.scrollIntoView({ behavior: "smooth" });
    if (i === 2) document.getElementById("lepa")?.scrollIntoView({ behavior: "smooth" });
    if (i === 3) book("diskretno");
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const split = SplitText.create(".hero h1 .ln", { type: "lines", mask: "lines", linesClass: "split-line" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(".lens", { "--iris": "6%" }, { "--iris": "120%", duration: 2.1, ease: "expo.inOut" }, 0)
        .from(".lens img", { scale: 1.32, duration: 2.6, ease: "expo.out" }, 0.1)
        .from(".reticle .tk", { drawSVG: "50% 50%", duration: 1.2, stagger: 0.04 }, 0.4)
        .to(".reticle", { autoAlpha: 0.35, duration: 1.2 }, 1.6)
        .from(split.lines, { yPercent: 105, duration: 1.3, stagger: 0.09 }, 0.35)
        .from(".hero .lead", { autoAlpha: 0, y: 18, filter: "blur(6px)", duration: 1.2 }, 0.75)
        .from(".hero .row", { autoAlpha: 0, y: 24, duration: 1, stagger: 0.07 }, 0.9)
        .from(".seal", { autoAlpha: 0, y: -12, duration: 0.9 }, 1.5)
        .from(".slot", { autoAlpha: 0, x: -40, filter: "blur(8px)", duration: 1.2 }, 1.35);
      // gentle parallax of the photo as the hero leaves
      gsap.to(".lens img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      return () => split.revert();
    });
  }, { scope: root });

  return (
    <section ref={root} className="wrap hero" aria-label="Uvod">
      <div>
        <h1 className="h" aria-label={`${L.h1a} ${L.h1b}`}><span className="ln" style={{ display: "block" }} aria-hidden="true">{L.h1a}</span><span className="ln" style={{ display: "block" }} aria-hidden="true"><em>{L.h1b}</em></span></h1>
        <p className="lead">{L.lead}</p>
        <div className="concerns" role="list">
          {L.c.map(([b, s], i) => { const I = ICONS[i]; return (
            <button key={b} className="row" onClick={go(i)} role="listitem">
              <span className="ri"><I size={21} /></span><span><b>{b}</b><small>{s}</small></span><ArrowRight size={18} className="ra" />
            </button>); })}
        </div>
        {lang === "en" && (
          <p className="mono muted" style={{ marginTop: ".9rem", fontSize: ".78rem", textTransform: "none", letterSpacing: ".02em" }}>
            Više sadržaja na engleskom uskoro · More English content coming soon
          </p>
        )}
      </div>
      <div className="lens-col" style={{ position: "relative" }}>
        <div className="lens">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/hero_microscope.jpg" alt="Prof. dr Krunić analizira uzorak pod mikroskopom" fetchPriority="high" />
          <svg className="reticle" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {[...Array(9)].map((_, i) => <line key={"h" + i} className="tk" x1={10 + i * 10} y1="2" x2={10 + i * 10} y2={i % 2 ? 4 : 6} stroke="#fff" strokeWidth=".25" />)}
            {[...Array(9)].map((_, i) => <line key={"v" + i} className="tk" x1="2" y1={10 + i * 10} x2={i % 2 ? 4 : 6} y2={10 + i * 10} stroke="#fff" strokeWidth=".25" />)}
            <line className="tk" x1="62" y1="38" x2="62" y2="54" stroke="#fff" strokeWidth=".2" /><line className="tk" x1="54" y1="46" x2="70" y2="46" stroke="#fff" strokeWidth=".2" />
          </svg>
          <div className="seal"><SealCheck size={28} weight="fill" /><span><b>American Board of Dermatology</b><br />Mikrografska (Mohs) hirurgija</span></div>
        </div>
        <div className="slot card lift">
          <div className="mono muted" style={{ display: "flex", alignItems: "center", gap: ".55rem" }}><span className="pulse" /> {L.first}</div>
          {f0 ? <div className="when serif num">{DLONG[f0.d.getDay()]}, {f0.d.getDate()}. {MN[f0.d.getMonth()]} · {f0.t}</div>
              : <div className="when"><span className="sk">Ponedeljak, 00. nov · 00:00</span></div>}
          <div className="muted" style={{ fontSize: ".88rem" }}>Pregled i dermoskopija · 9.000 RSD</div>
          <div style={{ display: "flex", gap: ".45rem", alignItems: "center", marginTop: ".9rem", flexWrap: "wrap" }}>
            {same.map((x) => <button key={x.t} className="chip num" onClick={() => book("dermo", { doc: "ma", day: x.d, time: x.t })} aria-label={`Rezerviši ${DN[x.d.getDay()]} ${x.t}`}>{x.t}</button>)}
            <button className="btn btn-i btn-sm" style={{ marginLeft: "auto" }} onClick={() => f0 && book("dermo", { doc: "ma", day: f0.d, time: f0.t })}>{L.reserve} <ArrowRight size={16} className="arr" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
