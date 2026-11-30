"use client";
import { useRef } from "react";
import { ArrowRight, GraduationCap, Microscope, SealCheck, UsersThree } from "@phosphor-icons/react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import { DOCS } from "@/lib/data";
import { t } from "@/lib/i18n";

const OTHERS = [
  { key: "ma" as const, p: "Specijalizacija na Klinici za dermatovenerologiju Medicinskog fakulteta u Beogradu. Estetika i laseri; u CMSD usavršava Mohs hirurgiju uz Prof. Krunića.", k: "dermo" },
  { key: "md" as const, p: "Specijalista dermatovenerologije. Pregledi kože, kose i noktiju, dermoskopija mladeža i lečenje hroničnih bolesti kože.", k: "spec" },
  { key: "zz" as const, p: "Blefaroplastika gornjih i donjih kapaka i rekonstrukcija posle uklanjanja tumora u predelu oka.", k: "blef" },
];
const STATS: [string, string, string][] = [
  ["20", "+", "godina Prof. Krunić radi Mohs hirurgiju, akreditovan od American College of Mohs Surgery"],
  ["2019", "", "od kada se Mohs hirurgija, njegovim zalaganjem, primenjuje u Srbiji"],
  ["2024", "", "leto u kom je osnovan Centar za Mohs hirurgiju i dermatovenerologiju"],
  ["4", "", "lekara: dermatovenerolozi, Mohs hirurg i okuloplastični hirurg"],
];

export default function Team() {
  const root = useRef<HTMLElement>(null);
  const { book, lang } = useUI();
  const L = t(lang);
  useGSAP(() => {
    const split = SplitText.create("#tim .h2", { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 78%" } });
    gsap.fromTo(".prof .pp img:not(.pp-face)", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".prof", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".prof .pp", { clipPath: "inset(0 0 100% 0)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".prof", start: "top 80%" } });
    gsap.from(".cr", { autoAlpha: 0, x: -16, stagger: 0.08, duration: 0.9, scrollTrigger: { trigger: ".prof", start: "top 70%" } });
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
        <h2 id="tim-h" className="h h2">Ko vas <em>pregleda.</em></h2>
        <p className="lead">Lekar koji operiše je i lekar koji gleda uzorak pod mikroskopom. Zato se kod Mohs hirurgije rezultat analize zna istog dana, dok ste još u Centru.</p>
      </div>
      <div className="tg">
        <article className="card prof">
          <div className="pp">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/krunic_lab.jpg" alt="Prof. dr Aleksandar Krunić u laboratoriji" loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pp-face" src="/img/krunic_portrait.webp" alt="" aria-hidden loading="lazy" />
          </div>
          <div className="pi">
            <div className="mono muted">Osnivač centra · Mohs hirurg</div>
            <div className="nm serif">Prof. dr Aleksandar Krunić</div>
            <div className="cr"><SealCheck size={21} /><span><b>American Board of Dermatology</b><small>Sertifikat za mikrografsku (Mohs) hirurgiju, važi do 2033.</small></span></div>
            <div className="cr"><UsersThree size={21} /><span><b>American College of Mohs Surgery</b><small>Akreditovani Mohs hirurg više od 20 godina; predavač na kongresima ESMS, EADV i SSDV</small></span></div>
            <div className="cr"><Microscope size={21} /><span><b>ICDP dermatopatologija</b><small>Specijalna kvalifikacija Međunarodnog komiteta za dermatopatologiju</small></span></div>
            <div className="cr"><GraduationCap size={21} /><span><b>Northwestern University, Chicago</b><small>Predavanja i praktična nastava; mentor programa Mohs obuke u CMSD</small></span></div>
            <button className="btn btn-a btn-sm" style={{ marginTop: "1.1rem" }} onClick={() => book("prof")}>Pregled profesora · 10.000 RSD <ArrowRight size={16} className="arr" /></button>
          </div>
        </article>
        <div className="docs">
          {OTHERS.map((d) => { const D = DOCS[d.key], C = L.team.docs[d.key]; return (
            <article key={d.key} className="card doc tilt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="ph"><img src={D.img} alt={C.n} loading="lazy" /></div>
              <div><div className="mono muted">{C.r}</div><div className="dn">{C.n}</div><p>{d.p}</p>
                <button className="lnk" onClick={() => book(d.k)}>Slobodni termini <ArrowRight size={15} /></button></div>
            </article>); })}
        </div>
      </div>

      <div className="mission">
        <blockquote className="mq serif">Da svakom pacijentu pružimo pažnju, stručnost i kvalitet nege kakav bismo želeli <em>za sopstvenu porodicu.</em></blockquote>
        <div className="stats">
          {STATS.map(([v, s, l]) => (
            <div key={l} className="stat"><div className="vv serif num"><span className="v" data-v={v}>{v}</span>{s}</div><p>{l}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
