"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, InstagramLogo, Play, Plus } from "@phosphor-icons/react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import Rings from "./Rings";
import { ARTICLES_META } from "@/lib/data";
import { t } from "@/lib/i18n";
import { firstFree, useDays } from "@/lib/slots";
import { dayLong } from "@/lib/locale";

const REELS: [string, string, string][] = [["Predrasude", "#15", "0:48"], ["Kako da znate", "", "1:12"], ["Male promene", "", "0:56"], ["PRP", "", "1:05"]];

export default function Knowledge() {
  const root = useRef<HTMLElement>(null);
  const { toast, lang } = useUI();
  const L = t(lang);
  const days = useDays();
  const [op, setOp] = useState(0);
  const f = days.length ? firstFree(days, "ma", 1)[0] : null;
  const faq: [string, string][] = [["Kada je slobodan prvi termin?", f ? `Trenutno: ${dayLong(f.d, lang).toLowerCase()} u ${f.t}. Slobodne termine za svaku uslugu i lekara vidite pri zakazivanju i odmah rezervišete.` : "Slobodne termine vidite pri zakazivanju."], ...(L.knowledge.faq as [string, string][])];

  useGSAP(() => {
    const split = SplitText.create("#znanje .h2", { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 78%" } });
    gsap.from(".reel", { autoAlpha: 0, y: 60, rotate: 2, stagger: 0.1, duration: 1.2, scrollTrigger: { trigger: ".reels", start: "top 85%" } });
    return () => split.revert();
  }, { scope: root });

  return (
    <section ref={root} id="znanje" className="sec wrap" aria-labelledby="znanje-h">
      <div className="sh">
        <h2 id="znanje-h" className="h h2">Pitanja koja nam postavljate, <em>odgovori lekara.</em></h2>
        <p className="lead">Kratki video odgovori sa Instagrama <span style={{ whiteSpace: "nowrap" }}><InstagramLogo size={16} style={{ display: "inline", verticalAlign: "-2px" }} /> @cmsd_dr_krunic_beograd</span> i tekstovi lekara, povezani sa uslugama.</p>
      </div>
      <div className="kg">
        <div>
          <div className="reels">
            {REELS.map(([a, b, d], i) => (
              <button key={a} className={`reel r${i}`} onClick={() => toast("U pravom sajtu ovde se pušta video sa Instagrama.")} aria-label={`Video: ${a} ${b}`}>
                <Rings className="rg" stroke={i === 2 ? "#141E4F" : "#fff"} count={4} cross={false} />
                <span className="pl"><Play size={14} weight="fill" /></span><span className="du mono num">{d}</span>
                <span className="t">{a} {b && <em>{b}</em>}</span>
              </button>
            ))}
          </div>
          <div className="arts">
            {L.knowledge.articles.map((x, i) => (
              <button key={x.t} className="art" onClick={() => toast("Članak se otvara na posebnoj strani bloga.")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <span className="ath"><img src={ARTICLES_META[i].img} alt="" loading="lazy" /></span>
                <span><small className="mono">{x.c} · {x.k}</small><b>{x.t}</b></span>
                <span className="aar" aria-hidden><ArrowUpRight size={18} /></span>
              </button>
            ))}
          </div>
        </div>
        <div className="card faq">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingBottom: ".5rem" }}><span className="serif" style={{ fontSize: "1.8rem" }}>Česta pitanja</span><span className="mono muted">32 odgovora</span></div>
          {faq.map(([q, a], i) => (
            <div key={q} className={`fq ${op === i ? "op" : ""}`}>
              <button id={`faq-h-q-${i}`} aria-expanded={op === i} aria-controls={`faq-h-a-${i}`} onClick={() => setOp(op === i ? -1 : i)}>{q}<Plus size={18} /></button>
              <div className="a" id={`faq-h-a-${i}`} role="region" aria-labelledby={`faq-h-q-${i}`}><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
