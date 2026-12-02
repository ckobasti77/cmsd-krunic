"use client";
import { useRef } from "react";
import { ArrowRight, LockSimple, Microscope, Scan, SealCheck, Sparkle } from "@phosphor-icons/react";
import { gsap, useGSAP, dirX } from "@/lib/gsap";
import { splitWords, restoreWords, afterLangHold } from "@/lib/textReveal";
import { useUI } from "./UIProvider";
import { t, fmtPrice } from "@/lib/i18n";
import { firstFree, useDays } from "@/lib/slots";
import { dayBtn, dayMid } from "@/lib/locale";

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
      // case-2 opt-out (data-reveal="off"): the hero heading animates on the
      // hero's OWN clock, but with the shared splitter — word spans, never
      // SplitText lines. clearProps keeps inline opacity:1 (the .reveal-word
      // base rule is opacity:0; clearing opacity would re-hide the heading).
      const lns = Array.from(root.current!.querySelectorAll<HTMLElement>("h1 .ln"));
      const playHead = () => {
        const words = lns.flatMap((ln) => splitWords(ln));
        if (!words.length) return;
        const order = [...words].sort(() => Math.random() - 0.5);
        gsap.set(order, { opacity: 0, y: 14, filter: "blur(6px)" });
        gsap.to(order, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.55, ease: "power3.out", stagger: 0.028, delay: 0.35, clearProps: "transform,filter",
          onComplete: () => lns.forEach((ln) => ln.setAttribute("data-reveal-state", "revealed")) });
      };
      // Locale switch: the heading stays WHOLE through the strict hold window,
      // then plays on the shared clock (a fresh mount plays immediately).
      afterLangHold(() => { if (root.current?.isConnected) playHead(); });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(".lens", { "--iris": "6%" }, { "--iris": "120%", duration: 2.1, ease: "expo.inOut" }, 0)
        .from(".lens img", { scale: 1.32, duration: 2.6, ease: "expo.out" }, 0.1)
        .from(".reticle .tk", { drawSVG: "50% 50%", duration: 1.2, stagger: 0.04 }, 0.4)
        .to(".reticle", { autoAlpha: 0.35, duration: 1.2 }, 1.6)
        .from(".hero .lead", { autoAlpha: 0, y: 18, filter: "blur(6px)", duration: 1.2 }, 0.75)
        .from(".hero .row", { autoAlpha: 0, y: 24, duration: 1, stagger: 0.07 }, 0.9)
        .from(".seal", { autoAlpha: 0, y: -12, duration: 0.9 }, 1.5)
        .from(".slot", { autoAlpha: 0, x: dirX(-40), filter: "blur(8px)", duration: 1.2 }, 1.35);
      // gentle parallax of the photo as the hero leaves
      gsap.to(".lens img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      return () => { lns.forEach(restoreWords); };
    });
  }, { scope: root });

  return (
    <section ref={root} className="wrap hero" data-reveal="off" aria-label={L.hero.ariaIntro}>
      <div>
        <h1 className="h" aria-label={`${L.hero.h1a} ${L.hero.h1b}`}><span className="ln" style={{ display: "block" }} aria-hidden="true">{L.hero.h1a}</span><span className="ln" style={{ display: "block" }} aria-hidden="true"><em>{L.hero.h1b}</em></span></h1>
        <p className="lead">{L.hero.lead}</p>
        <div className="concerns" role="list">
          {L.hero.c.map(([b, s], i) => { const I = ICONS[i]; return (
            <button key={b} className="row" onClick={go(i)} role="listitem">
              <span className="ri"><I size={21} /></span><span><b>{b}</b><small>{s}</small></span><ArrowRight size={18} className="ra" />
            </button>); })}
        </div>
      </div>
      <div className="lens-col" style={{ position: "relative" }}>
        <div className="lens">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/hero_microscope.jpg" alt={L.alt.hero} fetchPriority="high" />
          <svg className="reticle" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {[...Array(9)].map((_, i) => <line key={"h" + i} className="tk" x1={10 + i * 10} y1="2" x2={10 + i * 10} y2={i % 2 ? 4 : 6} stroke="#fff" strokeWidth=".25" />)}
            {[...Array(9)].map((_, i) => <line key={"v" + i} className="tk" x1="2" y1={10 + i * 10} x2={i % 2 ? 4 : 6} y2={10 + i * 10} stroke="#fff" strokeWidth=".25" />)}
            <line className="tk" x1="62" y1="38" x2="62" y2="54" stroke="#fff" strokeWidth=".2" /><line className="tk" x1="54" y1="46" x2="70" y2="46" stroke="#fff" strokeWidth=".2" />
          </svg>
          <div className="seal"><SealCheck size={28} weight="fill" /><span><b>American Board of Dermatology</b><br />{L.hero.seal}</span></div>
        </div>
        <div className="slot card lift">
          <div className="mono muted" style={{ display: "flex", alignItems: "center", gap: ".55rem" }}><span className="pulse" /> {L.hero.first}</div>
          {f0 ? <div className="when serif num">{dayMid(f0.d, lang)}{L.common.mid}{f0.t}</div>
              : <div className="when"><span className="sk">{L.hero.skeletonSlot}</span></div>}
          <div className="muted" style={{ fontSize: ".88rem" }}>{L.hero.slotService} {fmtPrice(L, 9000)}</div>
          <div style={{ display: "flex", gap: ".45rem", alignItems: "center", marginTop: ".9rem", flexWrap: "wrap" }}>
            {same.map((x) => <button key={x.t} className="chip num" onClick={() => book("dermo", { doc: "ma", day: x.d, time: x.t })} aria-label={`${L.hero.reserve} ${dayBtn(x.d, lang)} ${x.t}`}>{x.t}</button>)}
            <button className="btn btn-i btn-sm" style={{ marginInlineStart: "auto" }} onClick={() => f0 && book("dermo", { doc: "ma", day: f0.d, time: f0.t })}>{L.hero.reserve} <ArrowRight size={16} className="arr" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
