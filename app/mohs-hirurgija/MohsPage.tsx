"use client";
import { useRef, useState } from "react";
import { ArrowRight, Bandaids, Check, Crosshair, EnvelopeSimple, Globe, GraduationCap, Microscope, Minus, Plus, Scissors, Syringe, Needle, Leaf, Stack, Swap } from "@phosphor-icons/react";
const STEP_ICONS = [Syringe, Scissors, Microscope, Crosshair, Bandaids];
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "../components/UIProvider";
import Rings from "../components/Rings";
import MohsMap from "../components/MohsMap";
import { Dropzone } from "../components/Mohs";
import { tabKeys } from "@/lib/tabkeys";
import { PRICE_META } from "@/lib/data";
import { t, fmtPrice } from "@/lib/i18n";

const LAYERS = [
  { q: [1, 2], t: "Sloj 1", c: "Ćelije tumora u kvadrantima II i III. Lekar ih označava na mapi uzorka." },
  { q: [1], t: "Sloj 2", c: "Uklanja se samo kvadrant II. Ostatak kože ostaje netaknut." },
  { q: [], t: "Sloj 3", c: "Ivice su čiste. Rana se zatvara istog dana." },
];
const IND: [string, string][] = [
  ["Bazocelularni karcinom", "Najčešći rak kože. Raste sporo, ali se širi u dubinu ako se ne ukloni u celosti."],
  ["Planocelularni karcinom", "Zahteva sigurno uklanjanje sa čistim ivicama, što Mohs proverava odmah."],
  ["Lice, nos, uši, kapci", "Mesta gde je svaki milimetar zdrave kože važan za izgled i funkciju."],
  ["Tumori koji su se vratili", "Posle ranijeg lečenja, kada ivice tumora nisu jasne golim okom."],
];
const OTHER_T = ["Dermatofibrosarkom protuberans", "Keratoakantom", "Tumor vretenastih ćelija", "Karcinom lojnice", "Mikrocistični adneksalni karcinom", "Karcinom Merkelovih ćelija", "Pagetova bolest", "Atipični fibroksantom", "Lejomiosarkom", "Odabrani površinski melanomi"];
const ROLES: [typeof Scissors, string, string][] = [
  [Scissors, "Hirurg", "Uklanja kancerogeni deo kože, u tankom sloju i uz mapu orijentacije."],
  [Microscope, "Patolog", "Sam pregleda uzorak pod mikroskopom i označava gde su ostale ćelije tumora."],
  [Needle, "Rekonstruktivni hirurg", "Zatvara ranu tako da ožiljak bude što manji i što manje vidljiv."],
];
const HIST: [string, string, string][] = [
  ["kasne 1930-e", "Frederic E. Mohs", "Počeci tehnike, tada nazvane hemohirurgija."],
  ["sredina 1970-ih", "Perry Robins, NYU", "Histologija svežeg smrznutog tkiva i prvi program obuke za dermatologe."],
  ["2019.", "Srbija", "Zalaganjem Prof. Krunića metoda se uvodi u Srbiju, četvrtu zemlju u Evropi koja je zvanično priznaje."],
  ["leto 2024.", "CMSD Beograd", "Otvoren Centar za Mohs hirurgiju i dermatovenerologiju na Vračaru."],
];
const CLOSE: [typeof Leaf, string, string][] = [
  [Leaf, "Prirodno zarastanje", "Za manje rane na pogodnim mestima."],
  [Minus, "Linearni šav", "Većina rana: višak kože sa strana se uklanja da šav legne u ravan kože."],
  [Swap, "Flap", "Zdrava koža iz neposredne blizine prenosi se preko rane."],
  [Stack, "Graft", "Koža sa drugog dela tela, na primer iza uha."],
];
const FAQ: [string, string][] = [
  ["Da li je Mohs hirurgija bolna?", "Radi se u lokalnoj anesteziji. Budni ste, a mesto operacije je umrtvljeno."],
  ["Koliko traje?", "Najčešće se sve završava u toku jednog dana: uklanjanje, analiza u Centru i zatvaranje rane. Broj slojeva zavisi od tumora."],
  ["Šta mi treba za prvi pregled?", "Ako imate nalaz biopsije, pošaljite ga unapred. Ako nemate, počinje se pregledom kod profesora."],
  ["Šta mogu da očekujem posle operacije?", "Blago krvarenje, otok i modrice. Dobijate uputstva za previjanje i negu rane i termine kontrola."],
  ["Dolazim iz inostranstva. Kako da zakažem?", "Pošaljite nalaz unapred. Prof. dr Krunić govori engleski i italijanski. Plaćanje je moguće u EUR ili USD, a ako zahvat traži da ostanete nekoliko dana, predlažemo smeštaj."],
];

export default function MohsPage() {
  const root = useRef<HTMLDivElement>(null);
  const { book, lang } = useUI();
  const L = t(lang);
  const [layer, setLayer] = useState(0);
  const [op, setOp] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const h = SplitText.create(".mh-hero h1", { type: "chars,lines", mask: "lines", aria: "none" });
      gsap.from(h.chars, { yPercent: 110, stagger: 0.025, duration: 1.4, ease: "expo.out", delay: 0.1 });
      gsap.from(".mh-hero .rings-bg .ring", { drawSVG: "0%", duration: 2.4, stagger: 0.08, ease: "power2.inOut" });
      gsap.from(".mh-hero .eye", { scale: 0, duration: 1.6, ease: "expo.out", delay: 0.5 });
      gsap.to(".mh-hero .rings-bg", { rotate: 60, ease: "none", scrollTrigger: { trigger: ".mh-hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.from(".mh-intro > *", { autoAlpha: 0, y: 24, stagger: 0.12, duration: 1.2, delay: 0.6 });
      gsap.utils.toArray<HTMLElement>(".mp-h").forEach((el) => {
        const s = SplitText.create(el, { type: "lines", mask: "lines" });
        gsap.from(s.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: el, start: "top 82%" } });
      });
      gsap.from(".ind > div", { autoAlpha: 0, y: 30, stagger: 0.1, duration: 1, scrollTrigger: { trigger: ".ind", start: "top 85%" } });
      gsap.from(".cmp > div", { autoAlpha: 0, y: 40, stagger: 0.15, duration: 1.2, scrollTrigger: { trigger: ".cmp", start: "top 85%" } });
      gsap.from(".gs .g", { autoAlpha: 0, y: 40, stagger: 0.1, duration: 1.1, scrollTrigger: { trigger: ".gs", start: "top 85%" } });
      gsap.utils.toArray<HTMLElement>(".gs .gv").forEach((el) => {
        const end = Number(el.dataset.v), o = { v: end > 1000 ? end - 30 : 0 };
        gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", onUpdate: () => { el.textContent = String(Math.round(o.v)); }, scrollTrigger: { trigger: ".gs", start: "top 85%" } });
      });
      gsap.from(".roles-ph", { clipPath: "inset(0% 0% 100% 0% round 22px)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".roles", start: "top 80%" } });
      gsap.fromTo(".roles-ph img", { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".roles", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".role", { autoAlpha: 0, x: 40, stagger: 0.12, duration: 1, scrollTrigger: { trigger: ".roles", start: "top 75%" } });
      gsap.fromTo(".hist-line i", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".hist", start: "top 80%", end: "bottom 60%", scrub: 0.6 } });
      gsap.from(".hp", { autoAlpha: 0, y: 30, stagger: 0.15, duration: 1, scrollTrigger: { trigger: ".hist", start: "top 80%" } });
      gsap.from(".cls > div", { autoAlpha: 0, y: 30, rotate: 1.5, stagger: 0.1, duration: 1, scrollTrigger: { trigger: ".cls", start: "top 85%" } });
      gsap.from(".otags span", { autoAlpha: 0, y: 12, stagger: 0.04, duration: 0.7, scrollTrigger: { trigger: ".otags", start: "top 90%" } });
      const lm = gsap.utils.selector(".lmap");
      gsap.from(lm(".rg"), { drawSVG: "0%", stagger: 0.15, duration: 1.4, scrollTrigger: { trigger: ".lmap", start: "top 80%" } });
      gsap.from(lm(".ax"), { drawSVG: "50% 50%", duration: 1.2, scrollTrigger: { trigger: ".lmap", start: "top 80%" } });
      gsap.to(lm(".sweep"), { rotation: 360, svgOrigin: "120 120", repeat: -1, ease: "none", duration: 9 });
    });
    mm.add("(min-width: 821px) and (prefers-reduced-motion: no-preference)", () => {
      const track = document.querySelector<HTMLElement>(".hs-track")!;
      const tween = gsap.to(track, { x: () => -(track.scrollWidth - window.innerWidth), ease: "none",
        scrollTrigger: { trigger: ".hscroll", start: "top top", end: () => "+=" + (track.scrollWidth - window.innerWidth), pin: true, scrub: 0.8, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".hs-card").forEach((c) => {
        gsap.from(c.querySelector("h3"), { yPercent: 60, autoAlpha: 0, duration: 1, scrollTrigger: { trigger: c, containerAnimation: tween, start: "left 80%" } });
        gsap.from(c.querySelector(".n"), { xPercent: -30, autoAlpha: 0, duration: 1.2, scrollTrigger: { trigger: c, containerAnimation: tween, start: "left 85%" } });
      });
    });
  }, { scope: root });

  useGSAP(() => {
    const lm = gsap.utils.selector(".lmap");
    const L = LAYERS[layer];
    [0, 1, 2, 3].forEach((i) => gsap.to(lm(`.q${i}`), { opacity: L.q.includes(i) ? 1 : 0, duration: 0.7, ease: "power2.out" }));
    gsap.to(lm(".clean"), { opacity: L.q.length ? 0 : 1, duration: 0.7 });
    gsap.to(lm(".ok"), { opacity: L.q.length ? 0 : 1, duration: 0.5, delay: L.q.length ? 0 : 0.3 });
    if (!L.q.length) gsap.fromTo(lm(".okp"), { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.8, delay: 0.4 });
  }, { scope: root, dependencies: [layer] });

  return (
    <div ref={root}>
      <section className="mh-hero wrap" aria-labelledby="mh-h">
        <div className="rings-wrap"><Rings className="rings-bg" stroke="#203888" count={7} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="eye"><img src="/img/krunic_op.jpg" alt="Prof. dr Krunić tokom Mohs hirurgije" /></div></div>
        <h1 id="mh-h" className="h" aria-label="Sloj po sloj."><span aria-hidden="true">Sloj<br />po <em>sloj.</em></span></h1>
        <div className="mh-intro">
          <p className="lead" style={{ fontSize: "1.2rem", maxWidth: "38rem" }}>Mohs mikrografska hirurgija uklanja rak kože u tankim slojevima. Svaki sloj se odmah pregleda pod mikroskopom u Centru, i uklanja se dalje samo tamo gde je potrebno. Zdrava koža ostaje, ožiljak je što manji.</p>
          <div style={{ maxWidth: "21rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem" }}>
              {["Jedna poseta", "Lokalna anestezija", "Analiza istog dana", "Hirurg je i patolog"].map((x) => <span key={x} className="chip" style={{ background: "var(--white)", borderColor: "var(--line)" }}><Check size={14} weight="bold" color="var(--accent)" /> {x}</span>)}
            </div>
            <div style={{ display: "flex", gap: ".6rem", marginTop: "1.4rem", flexWrap: "wrap" }}>
              <button className="btn btn-a" onClick={() => book("mohs")}>Zakaži konsultaciju <ArrowRight size={18} className="arr" /></button>
              <a className="btn btn-o" href="#nalaz">Pošalji nalaz biopsije</a>
            </div>
          </div>
        </div>
      </section>

      <section className="hscroll" aria-labelledby="dan-h" role="group" tabIndex={0} aria-label="Vremenska linija: vaš dan u Centru — listajte strelicama">
        <div className="hs-track">
          <div className="hs-intro">
            <h2 id="dan-h" className="h" style={{ fontSize: "clamp(2.8rem,5vw,4.8rem)" }}>Vaš dan <em style={{ color: "var(--accent-on-ink)" }}>u Centru.</em></h2>
            <p style={{ color: "var(--on-ink)", marginTop: "1rem", fontSize: "1.05rem" }}>Od dolaska do zatvaranja rane, najčešće u toku jednog dana. Skrolujte kroz korake.</p>
          </div>
          {L.mohs.steps.map((s, i) => (
            <article key={s.t} className={`hs-card ${i === 2 ? "hl" : ""}`}>
              <span className="tm mono">{s.time}</span>
              <span className="n num">{i + 1}</span>
              {(() => { const Ic = STEP_ICONS[i]; return <Ic size={56} weight="thin" className="ico" />; })()}
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="gs-h">
        <div className="sh"><h2 id="gs-h" className="h h2 mp-h">Zlatni standard <em>za rak kože.</em></h2><p className="lead">Mohs mikrografska hirurgija danas je standard za lečenje određenih tipova karcinoma kože: visoka stopa izlečenja, uz minimalne estetske posledice.</p></div>
        <div className="gs">
          <div className="g tilt"><div className="gn serif num"><span className="gv" data-v="99">99</span>%</div><p>verovatnoća izlečenja bazocelularnog karcinoma kod prve dijagnoze, prema literaturi</p></div>
          <div className="g tilt"><div className="gn serif num"><span className="gv" data-v="94">94</span>%</div><p>kod tumora koji su se vratili posle ranijeg lečenja</p></div>
          <div className="g tilt"><div className="gn serif num"><span className="gv" data-v="2019">2019</span></div><p>godina od koje se Mohs hirurgija primenjuje u Srbiji</p></div>
          <div className="g tilt"><div className="gn serif num"><span className="gv" data-v="12">12</span>+</div><p>meseci subspecijalističke obuke posle specijalizacije iz dermatologije</p></div>
        </div>
      </section>

      <section className="sec wrap roles" aria-labelledby="roles-h">
        <div className="roles-ph">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/mohs_microscope.webp" alt="Ilustrativna fotografija rada uz mikroskop" loading="lazy" />
        </div>
        <div>
          <h2 id="roles-h" className="h h2 mp-h">Tri uloge, <em>jedan lekar.</em></h2>
          <p className="lead" style={{ marginTop: "1rem" }}>Lekar koji izvodi Mohs hirurgiju prvo je specijalista dermatologije, a zatim prolazi subspecijalističku obuku kroz stotine slučajeva. Tako postaje osposobljen za tri uloge.</p>
          <div className="role-list">{ROLES.map(([Ic, t, d], i) => <div key={t} className="role"><span className="ri"><Ic size={26} weight="light" /></span><span><b><i className="num">0{i + 1}</i>{t}</b><small>{d}</small></span></div>)}</div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="ind-h">
        <div className="sh"><h2 id="ind-h" className="h h2 mp-h">Kada se radi <em>Mohs hirurgija.</em></h2><p className="lead">O tome da li je Mohs pravi izbor odlučuje lekar na pregledu, na osnovu nalaza i mesta promene.</p></div>
        <div className="ind">{IND.map(([b, p]) => <div key={b}><b>{b}</b><p>{p}</p></div>)}</div>
        <div className="others"><span className="mono muted">Mohs se primenjuje i kod ređih tumora, posle stručne procene</span><div className="otags">{OTHER_T.map((t) => <span key={t}>{t}</span>)}</div></div>
      </section>

      <section className="sec wrap" aria-labelledby="map-h">
        <div className="sh"><h2 id="map-h" className="h h2 mp-h">Mapa uzorka, <em>kvadrant po kvadrant.</em></h2><p className="lead">Lekar deli uzorak na kvadrante i beleži tačno gde su ćelije tumora. Sledeći sloj se uzima samo sa tog mesta.</p></div>
        <div className="mohs-pin" style={{ minHeight: 0, padding: 0 }}>
          <div className="mapwrap lmap"><MohsMap id="lm" aria={L.mohs.mapAria} /></div>
          <div>
            <div className="btabs" role="tablist" aria-label="Sloji uzorka" onKeyDown={tabKeys(LAYERS.length, layer, setLayer)}>
              {LAYERS.map((l, i) => <button key={l.t} role="tab" id={`ml-tab-${i}`} aria-selected={i === layer} aria-controls="ml-panel" tabIndex={i === layer ? 0 : -1} className={i === layer ? "on" : ""} onClick={() => setLayer(i)}>{l.t}</button>)}
            </div>
            <p id="ml-panel" role="tabpanel" aria-labelledby={`ml-tab-${layer}`} tabIndex={0} className="serif" style={{ fontSize: "clamp(1.8rem,2.8vw,2.6rem)", lineHeight: 1.1, marginTop: "1.4rem", maxWidth: "30rem" }}>{LAYERS[layer].c}</p>
            <div className="cmp" style={{ marginTop: "2rem" }}>
              <div><h3>Klasična ekscizija</h3><ul>
                <li><Minus size={16} /> Ivice se proveravaju na uzorcima preseka</li>
                <li><Minus size={16} /> Nalaz patologa stiže naknadno</li>
                <li><Minus size={16} /> Šira margina zdrave kože, za svaki slučaj</li></ul></div>
              <div><h3>Mohs hirurgija</h3><ul>
                <li><Check size={16} color="var(--accent-on-ink)" weight="bold" /> Pregleda se cela ivica uzorka</li>
                <li><Check size={16} color="var(--accent-on-ink)" weight="bold" /> Rezultat istog dana, u Centru</li>
                <li><Check size={16} color="var(--accent-on-ink)" weight="bold" /> Uklanja se samo tkivo sa tumorom</li></ul></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="close-h">
        <div className="sh"><h2 id="close-h" className="h h2 mp-h">Kako se <em>zatvara rana.</em></h2><p className="lead">Zavisi od mesta i veličine rane. U složenijim slučajevima rekonstrukciju radi naš plastični ili okuloplastični hirurg.</p></div>
        <div className="cls">{CLOSE.map(([Ic, t, d]) => <div key={t} className="tilt"><Ic size={30} weight="light" /><b>{t}</b><p>{d}</p></div>)}</div>
      </section>

      <section className="sec wrap" aria-labelledby="hist-h">
        <div className="sh"><h2 id="hist-h" className="h h2 mp-h">Od Medisona <em>do Vračara.</em></h2><p className="lead">Tehnika je nastala u Americi pre skoro devedeset godina. U Srbiju je stigla 2019, zalaganjem Prof. dr Krunića.</p></div>
        <div className="hist">
          <div className="hist-line" aria-hidden><i /></div>
          {HIST.map(([y, t, d]) => <div key={y} className="hp"><span className="dot" aria-hidden /><span className="mono">{y}</span><b className="serif">{t}</b><p>{d}</p></div>)}
        </div>
      </section>

      <section id="nalaz" className="sec wrap" aria-labelledby="cena-h">
        <div className="sh"><h2 id="cena-h" className="h h2 mp-h">Cena pre <em>prvog poziva.</em></h2><p className="lead">Konačna cena zavisi od broja stadijuma i načina zatvaranja rane. Prihvatamo kartice i polise osiguranja.</p></div>
        <div className="mohs-foot" style={{ paddingBottom: 0 }}>
          <div className="card ptable">{L.prices.groups.mohs.items.map((n, i) => <div key={n} className="pr2"><span>{n}</span><b className="num">{fmtPrice(L, PRICE_META.mohs[i])}</b></div>)}</div>
          <div style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
            <Dropzone />
            <div className="card" style={{ padding: "1.3rem 1.5rem", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <Globe size={26} color="var(--brand)" style={{ flex: "none" }} />
              <div><b style={{ fontSize: "1.05rem" }}>Pacijenti iz regiona i inostranstva</b><p className="muted" style={{ fontSize: ".93rem", marginTop: ".25rem" }}>Dolaze nam iz Sofije, Skoplja, Bukurešta, Sarajeva, Podgorice, Banjaluke i Budimpešte. Pošaljite nalaz unapred; plaćanje je moguće u EUR ili USD (IBAN uputstvo), a ako zahvat traži da ostanete nekoliko dana, predlažemo smeštaj.</p></div>
            </div>
            <div className="card faq">
              {FAQ.map(([q, a], i) => (
                <div key={q} className={`fq ${op === i ? "op" : ""}`}><button id={`faq-m-q-${i}`} aria-expanded={op === i} aria-controls={`faq-m-a-${i}`} onClick={() => setOp(op === i ? -1 : i)}>{q}<Plus size={18} /></button><div className="a" id={`faq-m-a-${i}`} role="region" aria-labelledby={`faq-m-q-${i}`}><div><p>{a}</p></div></div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="edu-h">
        <div className="edu">
          <Rings className="edu-rings" stroke="#fff" count={6} />
          <div>
            <GraduationCap size={34} weight="light" color="var(--accent-on-ink)" />
            <h2 id="edu-h" className="h">Znanje koje <em>prenosimo dalje.</em></h2>
            <p>Program Mohs obuke pod mentorstvom Prof. dr Aleksandra Krunića, za specijalizante i specijaliste dermatovenerologije. Studenti medicine mogu da prisustvuju kao posmatrači.</p>
          </div>
          <ul>
            <li><b>Teorija i dermatopatologija</b><span>Anatomija i histologija kože, tipovi maligniteta, mikroskopska analiza tkiva.</span></li>
            <li><b>Praktična obuka</b><span>Asistiranje, uzimanje i priprema uzoraka, rekonstrukcija posle uklanjanja tumora.</span></li>
            <li><b>Rad sa pacijentima i mentorstvo</b><span>Od dijagnoze do postoperativne nege, analiza slučajeva i publikacija.</span></li>
            <li className="edu-cta"><a className="btn btn-a" href="mailto:info@cmsd-krunic.com?subject=Program%20Mohs%20obuke"><EnvelopeSimple size={18} /> Pošaljite biografiju</a></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
