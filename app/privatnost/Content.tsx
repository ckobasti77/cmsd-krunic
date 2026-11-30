"use client";
import { CLINIC } from "@/lib/data";
import { t } from "@/lib/i18n";
import { useUI } from "../components/UIProvider";

const tel = `+381${CLINIC.phoneMobile.replace(/\D/g, "")}`;

export default function Content() {
  const { lang } = useUI();
  const P = t(lang).legal.privacy;
  return (
    <section className="sec wrap" aria-labelledby="priv-h" style={{ paddingBottom: "6rem" }}>
      <h1 id="priv-h" className="h">{P.title}</h1>
      <p className="lead" style={{ marginTop: "1.5rem", maxWidth: "42rem" }}>
        {P.lead}
      </p>
      <div style={{ maxWidth: "42rem", marginTop: "2rem", display: "grid", gap: "1.4rem", lineHeight: 1.6 }}>
        {P.blocks.map(([b, rest]) => <p key={b}><b>{b}</b>{rest}</p>)}
        <p><b>{P.askLabel}</b>{P.askA}<a className="lnk" href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>{P.askB}<a className="lnk" href={`tel:${tel}`}>{CLINIC.phoneMobile}</a>{P.askC}</p>
      </div>
    </section>
  );
}
