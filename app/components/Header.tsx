"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarBlank, Clock, List, MapPin, Phone, TextAa, Translate, X } from "@phosphor-icons/react";
import { useUI } from "./UIProvider";
import { useDialog } from "@/lib/useDialog";
import { t } from "@/lib/i18n";
import { CLINIC } from "@/lib/data";

const HREF = ["/#zdrava", "/#lepa", "/mohs-hirurgija", "/#cene", "/#tim", "/#kontakt"];

export default function Header() {
  const { book, toast, lang, setLang } = useUI();
  const L = t(lang);
  const path = usePathname();
  const [ribbon, setRibbon] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [big, setBig] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [active, setActive] = useState("");
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const ids = ["zdrava", "lepa", "mohs", "cene", "tim", "kontakt"];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [path]);
  useDialog(drawerRef, drawer, () => setDrawer(false));

  const toggleBig = () => {
    const v = !big; setBig(v);
    document.documentElement.classList.toggle("big", v);
    toast(v ? "Veća slova su uključena." : "Veća slova su isključena.");
  };
  const langBtn = (l: "sr" | "en" | "ru" | "de") => () => {
    if (l === "ru" || l === "de") return toast("U prototipu je preveden samo engleski. Pravi sajt ima i ruski i nemački.");
    setLang(l);
  };

  return (
    <>
      {ribbon && (
        <div className="ribbon"><b>Prototip novog sajta</b> · Enigma IT · Zakazivanje je ovde samo prikaz i ne šalje podatke
          <button onClick={() => setRibbon(false)} aria-label="Zatvori obaveštenje"><X size={14} /></button></div>
      )}
      <div className="util"><div className="wrap">
        <span><Clock size={14} /> Pon–pet <b>10–20</b> · Sub <b>10–14</b></span>
        <span><MapPin size={14} /> {CLINIC.address}, Vračar</span>
        <div className="r">
          <button className="tg" onClick={toggleBig} aria-pressed={big}><TextAa size={15} /> {L.big}</button>
          <span className="lang"><Translate size={15} />
            {(["sr", "en", "ru", "de"] as const).map((l) => <button key={l} className={lang === l ? "on" : ""} onClick={langBtn(l)}>{l.toUpperCase()}</button>)}
          </span>
        </div>
      </div></div>
      <header className={`hdr ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap">
          <Link href="/" aria-label="CMSD početna">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo" src="/img/cmsd_word.png" alt="CMSD" />
          </Link>
          <nav className="nav" aria-label="Glavni meni">
            {L.nav.map((n, i) => {
              const id = HREF[i].split("#")[1] ?? "mohs";
              const on = HREF[i] === "/mohs-hirurgija" ? path === "/mohs-hirurgija" : path === "/" && active === id;
              return <Link key={n} href={HREF[i]} className={on ? "on" : ""}>{n}</Link>;
            })}
          </nav>
          <div className="r">
            <a className="tel" href="tel:+381117644179"><Phone size={18} /> {CLINIC.phoneLand}</a>
            <button className="btn btn-a btn-sm" onClick={() => book()}><CalendarBlank size={17} /> {L.book}</button>
            <a className="ib" href="tel:+381641330150" aria-label="Pozovi"><Phone size={19} /></a>
            <button className="ib" onClick={() => setDrawer(true)} aria-label="Otvori meni"><List size={20} /></button>
          </div>
        </div>
      </header>
      <div ref={drawerRef} className={`drawer ${drawer ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Meni" aria-hidden={!drawer} inert={!drawer}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "2.6rem" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo" src="/img/cmsd_word.png" alt="CMSD" />
          <button className="ib" style={{ display: "grid" }} onClick={() => setDrawer(false)} aria-label="Zatvori meni"><X size={20} /></button>
        </div>
        <nav>{L.nav.map((n, i) => <Link key={n} href={HREF[i]} onClick={() => setDrawer(false)}>{n}<ArrowUpRight size={22} /></Link>)}</nav>
        <div className="db">
          <button className="btn btn-o" onClick={toggleBig}><TextAa size={18} /> {L.big}</button>
          <button className="btn btn-a" onClick={() => { setDrawer(false); book(); }}><CalendarBlank size={18} /> {L.book}</button>
        </div>
      </div>
      <div className="mbar">
        <a className="btn btn-o" href="tel:+381641330150"><Phone size={18} /> Pozovi</a>
        <button className="btn btn-a" onClick={() => book()}><CalendarBlank size={18} /> {L.book}</button>
      </div>
    </>
  );
}
