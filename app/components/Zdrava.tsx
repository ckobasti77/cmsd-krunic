"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowCounterClockwise, Bell, Camera, CheckCircle } from "@phosphor-icons/react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import Rings from "./Rings";
import { SERVICE_META, type SvcKey } from "@/lib/data";
import { t, fmtPrice } from "@/lib/i18n";
import { firstFree, useDays } from "@/lib/slots";
import { dayLong } from "@/lib/locale";

const ROWS: { k: SvcKey; h: string; p: string; img: string }[] = [
  { k: "dermo", h: "Pregled i dermoskopija", p: "Pregled cele kože i mladeža dermoskopom. Preporuka: jednom godišnje.", img: "/img/skin_check.webp" },
  { k: "prof", h: "Pregled profesora", p: "Dermatovenerološki pregled kod Prof. dr Aleksandra Krunića.", img: "/img/mohs_microscope.webp" },
  { k: "krio", h: "Krioterapija", p: "Uklanjanje bradavica i keratoza zamrzavanjem, do 5 promena.", img: "/img/cryo.webp" },
  { k: "diskretno", h: "Diskretan pregled", p: "Polno prenosive bolesti, uz punu diskreciju i mogućnost pseudonima.", img: "/img/instruments.webp" },
];

function SkinCheck() {
  const { book, toast, lang } = useUI();
  const L = t(lang), Q = L.zdrava.quiz.questions, QT = L.zdrava.quiz.tags;
  const days = useDays();
  const [a, setA] = useState<string[]>([]);
  const [photo, setPhoto] = useState<string | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const i = a.length, done = i >= Q.length;
  const risk = a.slice(0, 4).includes("Da") || (a[0] === "Da" && a[5] === "Da");
  const free = days.length ? firstFree(days, "ma", 6) : [];
  const same = free.length ? free.filter((x) => x.d === free[0].d).slice(0, 4) : [];
  const extra = a.map((v, k) => (v === "Da" ? QT[k] : null)).filter(Boolean).join(", ") || "bez rizičnih odgovora";

  useEffect(() => {
    const f = () => setTimeout(() => card.current?.querySelector<HTMLButtonElement>(".yn button")?.focus({ preventScroll: true }), 700);
    window.addEventListener("cmsd:quiz", f);
    return () => window.removeEventListener("cmsd:quiz", f);
  }, []);
  useGSAP(() => {
    gsap.from(".qanim", { autoAlpha: 0, y: 16, filter: "blur(6px)", duration: 0.8, stagger: 0.06 });
  }, { scope: card, dependencies: [i], revertOnUpdate: true });

  return (
    <div ref={card} className="check" aria-live="polite">
      <Rings className="rings" stroke="#fff" count={6} />
      <div className="top"><span className="mono">Test promene na koži</span><span className="mono num">{done ? "Završeno" : `${i + 1} / ${Q.length}`}</span></div>
      <div className="progress"><span style={{ transform: `scaleX(${i / Q.length})` }} /></div>
      {!done ? (<>
        <div className="qq serif qanim">{Q[i]}</div>
        <div className="qhist qanim">{a.map((v, k) => <span key={k} className={v === "Da" ? "y" : ""}>{QT[k]}: {v}</span>)}</div>
        <div className="yn qanim">{["Da", "Ne"].map((v) => <button key={v} onClick={() => setA([...a, v])}>{v}</button>)}</div>
        {i > 0 ? <button className="back qanim" onClick={() => setA(a.slice(0, -1))}><ArrowLeft size={15} /> Prethodno pitanje</button>
               : <p className="qanim" style={{ color: "var(--on-ink-dim)", fontSize: ".85rem", marginTop: "1rem", position: "relative" }}>Test ne zamenjuje pregled, ali vam pomaže da ne odlažete.</p>}
      </>) : (<>
        <div className="mono qanim" style={{ display: "flex", gap: ".5rem", alignItems: "center", color: "var(--accent-on-ink)", marginTop: "1.4rem", position: "relative" }}><CheckCircle size={16} weight="fill" /> Rezultat</div>
        <div className="res-q serif qanim" style={{ position: "relative" }}>{risk ? "Preporuka je da zakažete preventivni pregled kod dermatologa." : "Vaša koža je trenutno u dobrom stanju, ali pratite eventualne promene."}</div>
        <p className="qanim" style={{ color: "var(--on-ink)", position: "relative", maxWidth: "32rem" }}>{risk ? `Promenu treba da pogleda lekar, dermoskopom. Pregled i dermoskopija traju oko 30 minuta i koštaju ${fmtPrice(L, SERVICE_META.dermo.p)}.` : "Za kontrolu mladeža najčešće je dovoljno jednom godišnje. Možemo da vas podsetimo."}</p>
        {risk ? (<>
          {free[0] && <div className="mono qanim" style={{ color: "var(--on-ink-dim)", marginTop: "1.3rem", position: "relative" }}>Prvi slobodni termini · {dayLong(free[0].d, lang)}</div>}
          <div className="slots qanim">{same.map((x) => <button key={x.t} className="num" onClick={() => book("dermo", { doc: "ma", day: x.d, time: x.t, extra, file: photo })}>{x.t}</button>)}</div>
          <label className="photo-up qanim"><input type="file" hidden accept="image/*" onChange={(e) => e.target.files?.[0] && setPhoto(e.target.files[0].name)} /><Camera size={20} /><span>{photo ? `${photo} · priloženo` : "Dodajte fotografiju promene (opciono). Lekar je vidi pre pregleda."}</span></label>
          <div className="qanim" style={{ display: "flex", gap: ".6rem", marginTop: "1.2rem", position: "relative", flexWrap: "wrap" }}>
            <button className="btn btn-a" onClick={() => book("dermo", { doc: "ma", extra, file: photo })}>Drugi termin <ArrowRight size={18} className="arr" /></button>
            <button className="btn btn-g" onClick={() => setA([])}><ArrowCounterClockwise size={17} /> Ponovi test</button>
          </div>
        </>) : (
          <div className="qanim" style={{ display: "flex", gap: ".6rem", marginTop: "auto", paddingTop: "1.4rem", position: "relative", flexWrap: "wrap" }}>
            <button className="btn btn-a" onClick={() => toast("Podsetnik za godišnju kontrolu je uključen (prototip).")}><Bell size={18} /> Podseti me za 12 meseci</button>
            <button className="btn btn-g" onClick={() => book("dermo", { doc: "ma", extra })}>Ipak zakaži pregled</button>
          </div>
        )}
      </>)}
    </div>
  );
}

export default function Zdrava() {
  const root = useRef<HTMLElement>(null);
  const { book, lang } = useUI();
  const L = t(lang);
  const peek = useRef<HTMLDivElement>(null);
  const [img, setImg] = useState(ROWS[0].img);

  useGSAP((_, contextSafe) => {
    const split = SplitText.create("#zdrava .h2", { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: "#zdrava .sh", start: "top 82%" } });
    gsap.from("#zdrava .sh .lead", { autoAlpha: 0, y: 20, duration: 1, scrollTrigger: { trigger: "#zdrava .sh", start: "top 80%" } });
    gsap.from(".check", { clipPath: "inset(12% 8% 12% 8% round 24px)", autoAlpha: 0.4, duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".check", start: "top 85%" } });
    gsap.from(".svc", { autoAlpha: 0, y: 30, stagger: 0.08, duration: 1, scrollTrigger: { trigger: ".svc-list", start: "top 85%" } });
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (min-width: 821px)", () => {
      const xTo = gsap.quickTo(peek.current, "x", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(peek.current, "y", { duration: 0.6, ease: "power3" });
      const move = contextSafe!((e: MouseEvent) => { xTo(e.clientX + 150); yTo(e.clientY); });
      const list = root.current!.querySelector(".svc-list")!;
      const show = contextSafe!(() => gsap.to(peek.current, { autoAlpha: 1, scale: 1, duration: 0.5 }));
      const hide = contextSafe!(() => gsap.to(peek.current, { autoAlpha: 0, scale: 0.85, duration: 0.4 }));
      list.addEventListener("mousemove", move as EventListener); list.addEventListener("mouseenter", show); list.addEventListener("mouseleave", hide);
      return () => { list.removeEventListener("mousemove", move as EventListener); list.removeEventListener("mouseenter", show); list.removeEventListener("mouseleave", hide); };
    });
    return () => split.revert();
  }, { scope: root });

  return (
    <section ref={root} id="zdrava" className="sec wrap" aria-labelledby="zdrava-h">
      <div className="sh">
        <h2 id="zdrava-h" className="h h2">Promena na koži? <em>Ne odlažite pregled.</em></h2>
        <p className="lead">Odgovorite na šest pitanja. Ako je potreban pregled, odmah vidite slobodne termine. Bez formulara i bez čekanja na poziv.</p>
      </div>
      <div className="zg">
        <SkinCheck />
        <div className="svc-list">
          {ROWS.map((r) => { return (
            <div key={r.k} className="svc" onMouseEnter={() => setImg(r.img)}>
              <div><h3>{r.h}</h3><p>{r.p}</p></div>
              <div style={{ textAlign: "right" }}><div className="p num">{fmtPrice(L, SERVICE_META[r.k].p)}</div><div className="d mono">{L.services.items[r.k].d}</div></div>
              <button className="btn btn-o btn-sm" onClick={() => book(r.k)}>Zakaži</button>
            </div>); })}
          <p className="muted" style={{ fontSize: ".9rem", marginTop: "1.2rem" }}>Pored ovoga: kondilomi, bolesti kose i noktiju, uklanjanje keratoza i fibroma, biopsija sa patohistologijom i kućna poseta. <a href="#cene" style={{ color: "var(--accent-ink)", fontWeight: 600 }}>Ceo cenovnik</a></p>
        </div>
      </div>
      <div ref={peek} className="peek" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {ROWS.map((r) => <img key={r.k} src={r.img} alt="" className={r.img === img ? "on" : ""} loading="lazy" />)}
      </div>
    </section>
  );
}
