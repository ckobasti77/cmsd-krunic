"use client";
import { useRef } from "react";
import { ArrowRight, GraduationCap, Microscope, SealCheck, UsersThree } from "@phosphor-icons/react";
import { gsap, SplitText, useGSAP, dirX } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import { DOCS, SERVICE_META } from "@/lib/data";
import { t, fmtPrice } from "@/lib/i18n";

const OTHERS = [
  { key: "ma" as const, k: "dermo" },
  { key: "md" as const, k: "spec" },
  { key: "zz" as const, k: "blef" },
];
const STATS: [string, string][] = [["20", "+"], ["2019", ""], ["2024", ""], ["4", ""]];

export default function Team() {
  const root = useRef<HTMLElement>(null);
  const { book, lang } = useUI();
  const L = t(lang);
  useGSAP(() => {
    const split = SplitText.create("#tim .h2", { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 78%" } });
    gsap.fromTo(".prof .pp img:not(.pp-face)", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".prof", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".prof .pp", { clipPath: "inset(0 0 100% 0)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".prof", start: "top 80%" } });
    gsap.from(".cr", { autoAlpha: 0, x: dirX(-16), stagger: 0.08, duration: 0.9, scrollTrigger: { trigger: ".prof", start: "top 70%" } });
    gsap.from(".docs > *", { autoAlpha: 0, y: 30, stagger: 0.12, duration: 1, scrollTrigger: { trigger: ".docs", start: "top 85%" } });
    // count-up stats
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.utils.toArray<HTMLElement>(".stat .v").forEach((el) => {
        const end = Number(el.dataset.v); const start = end > 1000 ? end - 40 : 0; const o = { v: start };
        el.textContent = String(start);
        gsap.to(o, { v: end, duration: 2, ease: "power3.out", onUpdate: () => { el.textContent = String(Math.round(o.v)); }, scrollTrigger: { trigger: ".stats", start: "top 85%" } });
      });
      gsap.from(".stat", { autoAlpha: 0, y: 30, stagger: 0.1, duration: 1, scrollTrigger: { trigger: ".stats", start: "top 88%" } });
      gsap.from(".mission .mq", { autoAlpha: 0, y: 30, duration: 1.2, scrollTrigger: { trigger: ".mission", start: "top 85%" } });
    }
    return () => split.revert();
  }, { scope: root });

  return (
    <section ref={root} id="tim" className="sec wrap" aria-labelledby="tim-h">
      <div className="sh">
        <h2 id="tim-h" className="h h2">{L.team.h2a} <em>{L.team.h2em}</em></h2>
        <p className="lead">{L.team.lead}</p>
      </div>
      <div className="tg">
        <article className="card prof">
          <div className="pp">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/krunic_lab.jpg" alt={L.alt.profLab} loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pp-face" src="/img/krunic_portrait.webp" alt="" aria-hidden loading="lazy" />
          </div>
          <div className="pi">
            <div className="mono muted">{L.team.founder}</div>
            <div className="nm serif">{L.team.docs.ak.n}</div>
            <div className="cr"><SealCheck size={21} /><span><b>{L.team.certs[0][0]}</b><small>{L.team.certs[0][1]}</small></span></div>
            <div className="cr"><UsersThree size={21} /><span><b>{L.team.certs[1][0]}</b><small>{L.team.certs[1][1]}</small></span></div>
            <div className="cr"><Microscope size={21} /><span><b>{L.team.certs[2][0]}</b><small>{L.team.certs[2][1]}</small></span></div>
            <div className="cr"><GraduationCap size={21} /><span><b>{L.team.certs[3][0]}</b><small>{L.team.certs[3][1]}</small></span></div>
            <button className="btn btn-a btn-sm" style={{ marginTop: "1.1rem" }} onClick={() => book("prof")}>{L.team.profBtn}{L.common.mid}{fmtPrice(L, SERVICE_META.prof.p)} <ArrowRight size={16} className="arr" /></button>
          </div>
        </article>
        <div className="docs">
          {OTHERS.map((d) => { const D = DOCS[d.key], C = L.team.docs[d.key]; return (
            <article key={d.key} className="card doc tilt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="ph"><img src={D.img} alt={C.n} loading="lazy" /></div>
              <div><div className="mono muted">{C.r}</div><div className="dn">{C.n}</div><p>{L.team.others[d.key]}</p>
                <button className="lnk" onClick={() => book(d.k)}>{L.team.freeTerms} <ArrowRight size={15} /></button></div>
            </article>); })}
        </div>
      </div>

      <div className="mission">
        <blockquote className="mq serif">{L.team.missionA} <em>{L.team.missionEm}</em></blockquote>
        <div className="stats">
          {STATS.map(([v, s], i) => (
            <div key={L.team.stats[i]} className="stat"><div className="vv serif num"><span className="v" data-v={v}>{v}</span>{s}</div><p>{L.team.stats[i]}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
