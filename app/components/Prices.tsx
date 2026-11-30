"use client";
import { useMemo, useRef, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";
import { Flip, gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import { CAT_KEYS, CLINIC, PRICE_META, type CatKey, type DocKey } from "@/lib/data";
import { t, fmtPrice } from "@/lib/i18n";
import { tabKeys } from "@/lib/tabkeys";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "dj").replace(/botox/g, "botoks");

export default function Prices() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const { book, lang } = useUI();
  const L = t(lang);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(0); // 0 = all, else CAT_KEYS[cat-1]
  const flip = useRef<Flip.FlipState | null>(null);
  const nq = norm(q.trim());
  const ALL = useMemo(() => CAT_KEYS.flatMap((ck) => L.prices.groups[ck].items.map((n, i) => ({ ck, c: L.prices.groups[ck].name, n, p: PRICE_META[ck][i] }))), [L]);
  const items = useMemo(() => ALL.filter((x) => (cat === 0 || x.ck === CAT_KEYS[cat - 1]) && (!nq || norm(x.n + " " + x.c).includes(nq))), [cat, nq, ALL]);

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
  const docsFor = (ck: CatKey): DocKey[] => (ck === "mohs" ? ["ak"] : ck === "blef" ? ["zz"] : ["ma", "md", "ak"]);

  const cats = [L.prices.allLabel, ...CAT_KEYS.map((k) => L.prices.groups[k].name)];

  return (
    <section ref={root} id="cene" className="sec wrap" aria-labelledby="cene-h">
      <div className="sh">
        <h2 id="cene-h" className="h h2">Oko 70 usluga, <em>nađenih za sekundu.</em></h2>
        <p className="lead">Sve cene su u dinarima, važe od 1. decembra 2024. Plaćanje gotovinom, karticama Visa, Mastercard i DinaCard, ili polisom: {CLINIC.insurers.join(", ")}.</p>
      </div>
      <div className="cg">
        <div className="cats" role="tablist" aria-label="Oblasti" onKeyDown={tabKeys(cats.length, cat, (i) => { capture(); setCat(i); })}>
          {cats.map((c, i) => (
            <button key={c} role="tab" id={`pc-tab-${i}`} aria-selected={i === cat} aria-controls="pc-panel" tabIndex={i === cat ? 0 : -1} className={i === cat ? "on" : ""} onClick={() => { capture(); setCat(i); }}>{c}<span className="num">{i === 0 ? ALL.length : PRICE_META[CAT_KEYS[i - 1]].length}</span></button>
          ))}
        </div>
        <div>
          <label className="search"><MagnifyingGlass size={22} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pretražite: botoks, mladež, nokat, biopsija…" aria-label="Pretraga cenovnika" />
            {q && <><span className="mono muted num" style={{ whiteSpace: "nowrap" }}>{items.length} rez.</span><button onClick={() => setQ("")} aria-label="Obriši pretragu" className="x" style={{ width: "2rem", height: "2rem", marginLeft: 0 }}><X size={14} /></button></>}</label>
          <div ref={list} id="pc-panel" role="tabpanel" aria-labelledby={`pc-tab-${cat}`} tabIndex={0} className="plist">
            {items.length ? items.map((x) => (
              <div key={x.c + x.n} className="pr3" data-flip-id={x.c + x.n}>
                <div className="nm">{hl(x.n)}<small>{x.c}</small></div>
                <div className="p num">{fmtPrice(L, x.p, true)}</div>
                <button className="btn btn-o" onClick={() => book({ g: x.c, n: x.n, p: x.p, d: "", docs: docsFor(x.ck), note: Array.isArray(x.p) ? "cena od" : undefined })}>Zakaži</button>
              </div>
            )) : <div style={{ padding: "3rem 0", textAlign: "center" }} className="muted">Nema rezultata za „{q}”. Pišite nam na Viber ili pozovite {CLINIC.phoneLand}.</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
