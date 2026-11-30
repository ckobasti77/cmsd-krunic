"use client";
import { useRef } from "react";
import { CalendarBlank, Car, ChatCircleText, CreditCard, EnvelopeSimple, NavigationArrow, Phone, TelegramLogo, WhatsappLogo } from "@phosphor-icons/react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import ClinicMap from "./ClinicMap";
import { CLINIC } from "@/lib/data";
import { t } from "@/lib/i18n";

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const { book, toast, lang } = useUI();
  const L = t(lang);
  useGSAP(() => {
    const split = SplitText.create(".contact .h2", { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: root.current, start: "top 75%" } });
    gsap.from(".cl > div", { autoAlpha: 0, y: 18, stagger: 0.08, duration: 0.9, scrollTrigger: { trigger: ".cl", start: "top 85%" } });
    gsap.from(".mapbox", { clipPath: "inset(10% 10% 10% 10% round 22px)", duration: 1.8, ease: "expo.inOut", scrollTrigger: { trigger: ".mapbox", start: "top 85%" } });
    gsap.fromTo(".giant", { xPercent: 6 }, { xPercent: -10, ease: "none", scrollTrigger: { trigger: ".giant", start: "top bottom", end: "bottom top", scrub: true } });
    return () => split.revert();
  }, { scope: root });

  const msg = (app: string) => () => toast(`U pravom sajtu se otvara ${app} razgovor sa Centrom.`);
  const dirs = `https://www.google.com/maps/dir/?api=1&destination=${CLINIC.lat},${CLINIC.lng}`;

  return (
    <section ref={root} id="kontakt" className="contact" aria-labelledby="kontakt-h">
      <div className="wrap">
        <div className="cgd">
          <div>
            <h2 id="kontakt-h" className="h h2">Vračar, <em>Požarevačka 32.</em></h2>
            <p className="muted" style={{ marginTop: "1.2rem", maxWidth: "30rem", fontSize: "1.05rem" }}>Najbrže je da termin zakažete online. Ako više volite razgovor, pozovite ili nam pišite na Viber, WhatsApp ili Telegram.</p>
            <div className="cl">
              <div><Phone size={22} /><span><b className="num"><a href="tel:+381641330150" style={{ textDecoration: "none" }}>{CLINIC.phoneMobile}</a> · <a href="tel:+381117644179" style={{ textDecoration: "none" }}>{CLINIC.phoneLand}</a></b><small>{L.common.hours}</small></span></div>
              <div><EnvelopeSimple size={22} /><span><b><a href={`mailto:${CLINIC.email}`} style={{ textDecoration: "none" }}>{CLINIC.email}</a></b><small>Za nalaze, pitanja i saradnju</small></span></div>
              <div><Car size={22} /><span><b>Parking zone i javne garaže u okolini</b><small>U Centru: čekaonica, osveženje i Wi-Fi za pratnju</small></span></div>
              <div><CreditCard size={22} /><span><b>Gotovina, Visa, Mastercard, DinaCard, transfer</b><small>Iz inostranstva u EUR ili USD, uz broj predračuna</small></span></div>
            </div>
            <div style={{ display: "flex", gap: ".5rem", marginTop: "1.6rem", flexWrap: "wrap" }}>
              <button className="btn btn-g btn-sm" onClick={msg("Viber")}><ChatCircleText size={17} /> Viber</button>
              <button className="btn btn-g btn-sm" onClick={msg("WhatsApp")}><WhatsappLogo size={17} /> WhatsApp</button>
              <button className="btn btn-g btn-sm" onClick={msg("Telegram")}><TelegramLogo size={17} /> Telegram</button>
              <button className="btn btn-a btn-sm" onClick={() => book()}><CalendarBlank size={17} /> Zakaži online</button>
            </div>
            <div className="ins-h mono">Polise dobrovoljnog osiguranja</div>
            <div className="ins">{CLINIC.insurers.map((i) => <span key={i}>{i}</span>)}</div>
          </div>
          <div className="mapbox">
            <ClinicMap />
            <div className="lab"><span><b>CMSD · {CLINIC.address}</b><small>{CLINIC.area}</small></span>
              <a className="btn btn-i btn-sm" href={dirs} target="_blank" rel="noopener noreferrer"><NavigationArrow size={16} /> Kako do nas</a></div>
          </div>
        </div>
        <div className="giant" aria-hidden>Sloj po sloj.</div>
        <footer className="footer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/cmsd_word_white.png" alt="CMSD" />
          <span>© 2026 {CLINIC.name}, Beograd</span>
          <span>Prototip dizajna: Enigma IT</span>
          <a href="/privatnost">Privatnost podataka</a>
        </footer>
      </div>
    </section>
  );
}
