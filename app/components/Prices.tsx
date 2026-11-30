"use client";
import { useMemo, useRef, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";
import { Flip, gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import { CLINIC, PRICES, type DocKey } from "@/lib/data";
import { tabKeys } from "@/lib/tabkeys";

const ALL = Object.entries(PRICES).flatMap(([c, arr]) => arr.map(([n, p]) => ({ c, n, p })));
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "dj").replace(/botox/g, "botoks");

export default function Prices() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const { book } = useUI();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Sve");
  const flip = useRef<Flip.FlipState | null>(null);
  const nq = norm(q.trim());
  const items = useMemo(() => ALL.filter((x) => (cat === "Sve" || x.c === cat) && (!nq || norm(x.n + " " + x.c).includes(nq))), [cat, nq]);

  const capture = () => { if (list.current) flip.current = Flip.getState(list.current.querySelectorAll(".pr3")); };
  useGSAP(() => {
    if (!flip.current) return;
    Flip.from(flip.current, { duration: 0.55, ease: "expo.out", absolute: false, onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.015 }), onLeave: (els) => gsap.to(els, { autoAlpha: 0, duration: 0.2 }) });
    flip.current = null;
  }, { scope: list, dependencies: [cat] });
  useGSAP(() => {
    const split = SplitText.create("#cene .h2", { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 78%" } });
    return () => split.revert();
  }, { scope: root });

  const hl = (n: string) => {
    if (!nq) return n;
    const i = norm(n).indexOf(nq);
    return i < 0 ? n : <>{n.slice(0, i)}<mark>{n.slice(i, i + nq.length)}</mark>{n.slice(i + nq.length)}</>;
  };
  const price = (p: (typeof ALL)[number]["p"]) => (p == null ? "na upit" : Array.isArray(p) ? `od ${p[0].toLocaleString("de-DE")}` : p.toLocaleString("de-DE")) + " RSD";
  const docsFor = (c: string): DocKey[] => (c === "Mohs hirurgija" ? ["ak"] : c === "Blefaroplastika" ? ["zz"] : ["ma", "md", "ak"]);

  const cats = ["Sve", ...Object.keys(PRICES)];

  return (
    <section ref={root} id="cene" className="sec wrap" aria-labelledby="cene-h">
      <div className="sh">
        <h2 id="cene-h" className="h h2">Oko 70 usluga, <em>nađenih za sekundu.</em></h2>
        <p className="lead">Sve cene su u dinarima, važe od 1. decembra 2024. Plaćanje gotovinom, karticama Visa, Mastercard i DinaCard, ili polisom: {CLINIC.insurers.join(", ")}.</p>
      </div>
      <div className="cg">
        <div className="cats" role="tablist" aria-label="Oblasti" onKeyDown={tabKeys(cats.length, cats.indexOf(cat), (i) => { capture(); setCat(cats[i]); })}>
          {cats.map((c, i) => (
            <button key={c} role="tab" id={`pc-tab-${i}`} aria-selected={c === cat} aria-controls="pc-panel" tabIndex={c === cat ? 0 : -1} className={c === cat ? "on" : ""} onClick={() => { capture(); setCat(c); }}>{c}<span className="num">{c === "Sve" ? ALL.length : PRICES[c].length}</span></button>
          ))}
        </div>
        <div>
          <label className="search"><MagnifyingGlass size={22} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pretražite: botoks, mladež, nokat, biopsija…" aria-label="Pretraga cenovnika" />
            {q && <><span className="mono muted num" style={{ whiteSpace: "nowrap" }}>{items.length} rez.</span><button onClick={() => setQ("")} aria-label="Obriši pretragu" className="x" style={{ width: "2rem", height: "2rem", marginLeft: 0 }}><X size={14} /></button></>}</label>
          <div ref={list} id="pc-panel" role="tabpanel" aria-labelledby={`pc-tab-${cats.indexOf(cat)}`} tabIndex={0} className="plist">
            {items.length ? items.map((x) => (
              <div key={x.c + x.n} className="pr3" data-flip-id={x.c + x.n}>
                <div className="nm">{hl(x.n)}<small>{x.c}</small></div>
                <div className="p num">{price(x.p)}</div>
                <button className="btn btn-o" onClick={() => book({ g: x.c, n: x.n, p: x.p, d: "", docs: docsFor(x.c), note: Array.isArray(x.p) ? "cena od" : undefined })}>Zakaži</button>
              </div>
            )) : <div style={{ padding: "3rem 0", textAlign: "center" }} className="muted">Nema rezultata za „{q}”. Pišite nam na Viber ili pozovite {CLINIC.phoneLand}.</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
