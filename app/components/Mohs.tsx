"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Check, FileArrowUp, Globe } from "@phosphor-icons/react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import MohsMap from "./MohsMap";
import { t } from "@/lib/i18n";

const CAPS = [
  ["Sloj 1 · ćelije tumora u kvadrantima II i III", "Lekar ih označava na mapi uzorka."],
  ["Sloj 2 · uklanja se samo kvadrant II", "Ostatak kože ostaje netaknut."],
  ["Sloj 3 · ivice su čiste", "Rana se zatvara istog dana."],
];

export function Dropzone({ compact = false }: { compact?: boolean }) {
  const { book } = useUI();
  const [file, setFile] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  return (
    <label className={`drop ${over ? "over" : ""} ${file ? "done" : ""}`}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files[0]; if (f) setFile(f.name); }}
      onClick={(e) => { if (file) { e.preventDefault(); book("mohs", { file }); } }}>
      <input type="file" className="vh-file" accept=".pdf,image/*" onChange={(e) => e.target.files?.[0] && setFile(e.target.files[0].name)} />
      <span className="pi">{file ? <Check size={24} weight="bold" /> : <FileArrowUp size={24} />}</span>
      <span style={{ flex: 1 }}><b>{file ?? "Imate nalaz biopsije?"}</b>
        <p>{file ? "Nalaz je spreman. U prototipu fajl ostaje na vašem uređaju — ništa se ne šalje. Izaberite termin za konsultaciju kod profesora." : compact ? "Prevucite PDF ili sliku ovde." : "Prevucite PDF ili sliku ovde. Javljamo se sa predlogom termina za konsultaciju kod profesora."}</p></span>
      <span className="btn btn-a btn-sm">{file ? "Izaberi termin" : "Izaberi fajl"}</span>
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

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const split = SplitText.create(q(".mohs h2"), { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 75%" } });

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
    return () => split.revert();
  }, { scope: root });

  return (
    <section ref={root} id="mohs" className="mohs" aria-labelledby="mohs-h">
      <div className="wrap mohs-pin">
        <div>
          <h2 id="mohs-h" className="h">Tumor se uklanja sloj po sloj, dok mikroskop ne potvrdi <em>da je čisto.</em></h2>
          <p className="lead" style={{ marginTop: "1.2rem" }}>Mohs hirurgija za bazocelularni i planocelularni karcinom, naročito na licu, nosu, ušima i kapcima. Lekar koji operiše sam pregleda uzorak, pa se zdrava koža čuva, a ožiljak ostaje što manji.</p>
          <div className="steps-v">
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
            <div className="mapwrap"><MohsMap id="home" /><span className="layer-ix mono muted num">Sloj {layer + 1} / 3</span></div>
            <div className="layer-cap"><b>{CAPS[layer][0]}</b><span className="muted">{CAPS[layer][1]}</span></div>
          </div>
        </div>
      </div>
      <div className="wrap mohs-foot">
        <div className="card ptable">
          <div className="pr2"><span>Mohs hirurgija, I stadijum tumora</span><b className="num">60.000 RSD</b></div>
          <div className="pr2"><span>Svaki sledeći stadijum</span><b className="num">25.000 RSD</b></div>
          <div className="pr2"><span>Primarno zatvaranje</span><b className="num">48.000 RSD</b></div>
          <div className="pr2"><span>Flap/graft zatvaranje</span><b className="num">107.000 RSD</b></div>
        </div>
        <div style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
          <Dropzone />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <span className="muted" style={{ display: "flex", gap: ".5rem", alignItems: "center", fontSize: ".92rem" }}><Globe size={18} /> Iz inostranstva? Pišite nam na engleskom, ruskom ili nemačkom.</span>
            <Link href="/mohs-hirurgija" className="btn btn-i btn-sm">Sve o Mohs hirurgiji <ArrowRight size={16} className="arr" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
