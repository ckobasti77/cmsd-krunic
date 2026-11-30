import type { Metadata } from "next";
import { CLINIC } from "@/lib/data";

export const metadata: Metadata = { title: "Privatnost podataka" };

const tel = `+381${CLINIC.phoneMobile.replace(/\D/g, "")}`;

export default function Privatnost() {
  return (
    <section className="sec wrap" aria-labelledby="priv-h" style={{ paddingBottom: "6rem" }}>
      <h1 id="priv-h" className="h">Privatnost podataka</h1>
      <p className="lead" style={{ marginTop: "1.5rem", maxWidth: "42rem" }}>
        Kratko i iskreno: šta ovaj prototip sajta radi sa podacima — i šta ne radi.
      </p>
      <div style={{ maxWidth: "42rem", marginTop: "2rem", display: "grid", gap: "1.4rem", lineHeight: 1.6 }}>
        <p><b>Šta obrazac za zakazivanje traži.</b> Ime i prezime (ili pseudonim), broj telefona, opciono e-mail i naziv osiguranja, i opciono PDF ili fotografiju nalaza.</p>
        <p><b>Šta se dešava sa tim podacima u prototipu.</b> Ništa. Ovaj prototip ništa ne šalje i ništa ne čuva: podaci ostaju u vašem pregledaču dok ne zatvorite stranicu, izabrani fajl ostaje na vašem uređaju i ne otprema se, a prikazani termini su demonstracija, ne stvarni raspored.</p>
        <p><b>Pravi sajt.</b> Pre pokretanja objavićemo punu politiku privatnosti sa svim podacima rukovaoca — {/* TODO(owner): ubaciti naziv ustanove, PIB i matični broj pri pokretanju pravog sajta; ne izmišljati. */}sedelište, PIB i matični broj — i pravni osnov za obradu podataka o zdravlju.</p>
        <p><b>Zahtevi za podatke i pitanja.</b> Pišite na <a className="lnk" href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a> ili pozovite <a className="lnk" href={`tel:${tel}`}>{CLINIC.phoneMobile}</a> — odgovaramo kao za bilo koji zahtev u vezi sa ličnim podacima.</p>
      </div>
    </section>
  );
}
