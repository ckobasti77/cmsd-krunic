"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDialog } from "@/lib/useDialog";
import { ArrowLeft, ArrowRight, CalendarBlank, CalendarPlus, Check, CreditCard, FileArrowUp, LockSimple, MapPin, Scan, Stethoscope, User, X } from "@phosphor-icons/react";
import { DOCS, SVC_KEYS, SERVICE_META, CLINIC, type DocKey, type Service, type SvcKey } from "@/lib/data";
import { t, fmtPrice } from "@/lib/i18n";
import { buildDays, firstFree, slotsFor } from "@/lib/slots";
import { dayBtn, dayLong, weekdayWord } from "@/lib/locale";
import { useUI } from "./UIProvider";

export type BookingOpts = { doc?: DocKey; day?: Date; time?: string; file?: string | null; extra?: string | null };
type Req = { svc: string | Service | null; opts: BookingOpts; n: number } | null;
const STEPS = ["Usluga", "Lekar", "Termin", "Vaši podaci"];

export default function BookingSheet({ request, onClose }: { request: Req; onClose: () => void }) {
  const { lang } = useUI();
  const L = t(lang);
  const svcOf = (k: SvcKey): Service => ({ ...L.services.items[k], ...SERVICE_META[k] });
  const open = !!request;
  const [days, setDays] = useState<Date[]>([]);
  const [svc, setSvc] = useState<Service | null>(null);
  const [svcKey, setSvcKey] = useState<string | null>(null);
  const [doc, setDoc] = useState<DocKey | null>(null);
  const [day, setDay] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", email: "", ins: "" });
  const [remind, setRemind] = useState<"viber" | "sms" | "email">("viber");
  const [pseudo, setPseudo] = useState(false);
  const [file, setFile] = useState<string | null>(null);
  const [extra, setExtra] = useState<string | null>(null);
  const [tried, setTried] = useState(false);
  const [code, setCode] = useState("");
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!request) return;
    const ds = buildDays();
    const s = typeof request.svc === "string" ? ((SVC_KEYS as string[]).includes(request.svc) ? svcOf(request.svc as SvcKey) : null) : request.svc;
    const d = request.opts.doc ?? (s && s.docs.length === 1 ? s.docs[0] : null);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset the flow each time a booking is requested
    setDays(ds); setSvc(s); setSvcKey(typeof request.svc === "string" ? request.svc : null); setDoc(d);
    setDay(request.opts.day ?? ds[0]); setTime(request.opts.time ?? null);
    setPseudo(!!s?.pseudo); setFile(request.opts.file ?? null); setExtra(request.opts.extra ?? null);
    setForm({ name: "", phone: "", email: "", ins: "" }); setTried(false); setRemind("viber");
    setStep(!s ? 0 : !d ? 1 : !request.opts.time ? 2 : 3);
    // svcOf is a pure function of L; re-running on locale change must not reset an open booking
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request]);

  useDialog(panel, open, onClose);

  const groups = useMemo(() => {
    const g: Record<string, [SvcKey, Service][]> = {};
    SVC_KEYS.forEach((k) => { const v = svcOf(k); (g[v.g] ||= []).push([k, v]); });
    return g;
    // svcOf is derived from L, already in deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [L]);
  const singleDoc = svc ? svc.docs.length === 1 : false;
  const errName = form.name.trim().length < 2, errPhone = form.phone.replace(/\D/g, "").length < 8;
  const can = (step === 0 && svc) || (step === 1 && doc) || (step === 2 && time) || step === 3;

  const next = () => {
    if (step === 3) {
      setTried(true);
      if (errName || errPhone) return;
      setCode("A-" + (2700 + Math.floor(Math.random() * 280)));
      setStep(4); return;
    }
    let s = step + 1;
    if (s === 1 && singleDoc) { setDoc(svc!.docs[0]); s = 2; }
    setStep(s);
  };
  const back = () => { let s = step - 1; if (s === 1 && singleDoc) s = 0; setStep(Math.max(0, s)); };

  const ics = () => {
    if (!day || !time || !svc || !doc) return;
    const [h, m] = time.split(":").map(Number); const d = new Date(day); d.setHours(h, m);
    const e = new Date(d.getTime() + 30 * 60000);
    const f = (x: Date) => `${x.getFullYear()}${String(x.getMonth() + 1).padStart(2, "0")}${String(x.getDate()).padStart(2, "0")}T${String(x.getHours()).padStart(2, "0")}${String(x.getMinutes()).padStart(2, "0")}00`;
    const body = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//CMSD prototip//SR\r\nBEGIN:VEVENT\r\nUID:${code}@cmsd-prototip\r\nDTSTART:${f(d)}\r\nDTEND:${f(e)}\r\nSUMMARY:CMSD – ${svc.n}\r\nLOCATION:${CLINIC.address}, Beograd\r\nDESCRIPTION:${L.team.docs[doc].n}\r\nEND:VEVENT\r\nEND:VCALENDAR`;
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = "CMSD-termin.ics"; a.click();
  };

  const slots = day && doc ? slotsFor(day, doc, days[0]?.toDateString() === day.toDateString()) : [];

  return (
    <>
      <div className={`ov ${open ? "open" : ""}`} onClick={onClose} aria-hidden />
      <aside ref={panel} className={`sheet ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Zakazivanje termina" aria-hidden={!open} inert={!open}>
        <div className="sh-h">
          {step < 4 ? (
            <div className="steps">
              {STEPS.map((t, i) => (
                <span key={t} className={`stp ${i < step ? "done" : i === step ? "cur" : ""}`}><i>{i < step ? <Check size={13} weight="bold" /> : i + 1}</i><span>{t}</span></span>
              ))}
            </div>
          ) : <span className="mono muted">Termin je zakazan</span>}
          <button className="x" onClick={onClose} aria-label="Zatvori"><X size={18} /></button>
        </div>

        <div className="sh-b">
          {step === 4 && svc && doc && day && time ? (
            <div className="done">
              <div className="tick"><Check size={30} weight="bold" /></div>
              <h3 className="h" style={{ fontSize: "2.6rem", marginTop: "1rem" }}>Vidimo se {weekdayWord(day, lang)}.</h3>
              <p className="muted" style={{ fontSize: ".85rem", marginTop: ".35rem" }}>Rezervacija je prikaz prototipa — termin nije stvarno zakazan i ništa nije poslato Centru.</p>
              <p className="muted">Potvrda stiže na {remind === "viber" ? "Viber" : remind === "sms" ? "SMS" : "mejl"}. Dan pre termina šaljemo podsetnik sa dugmetom „Potvrđujem”.</p>
              <div className="ticket">
                <div className="th mono"><span>CMSD · Vračar</span><span>#{code}</span></div>
                <div className="big">{dayLong(day, lang)}</div>
                <div style={{ color: "var(--accent-ink)", fontWeight: 600, marginBottom: ".6rem" }}>u {time}</div>
                <div className="li"><Stethoscope size={18} /><span><b>{svc.n}</b><br /><small className="muted">{L.team.docs[doc].n}</small></span></div>
                <div className="li"><MapPin size={18} /><span><b>{CLINIC.address}, Vračar</b></span></div>
                {pseudo && <div className="li"><LockSimple size={18} /><span><b>Pod pseudonimom „{form.name}”</b></span></div>}
                <div className="li"><CreditCard size={18} /><span><b>{fmtPrice(L, svc.p, true)}</b><br /><small className="muted">{form.ins ? "Polisa: " + form.ins : "Plaćanje u Centru, gotovinom ili karticom"}</small></span></div>
              </div>
              <p className="muted" style={{ fontSize: ".83rem", marginTop: "1.1rem" }}>Prototip: Ovo je demonstracija interfejsa. Termin nije rezervisan, podaci nisu poslati i nijedan zapis nije sačuvan.</p>
              <div style={{ display: "flex", gap: ".6rem", justifyContent: "center", marginTop: "1.4rem", flexWrap: "wrap" }}>
                <button className="btn btn-i" onClick={ics}><CalendarPlus size={18} /> Dodaj u kalendar</button>
                <button className="btn btn-o" onClick={onClose}>Nazad na sajt</button>
              </div>
            </div>
          ) : (
            <>
              <div className="pane">
                {step === 0 && (<>
                  <h3>Šta želite da zakažete?</h3>
                  {Object.entries(groups).map(([g, arr]) => (
                    <div key={g}>
                      <div className="grp">{g}</div>
                      <div className="opts" style={{ margin: 0 }}>
                        {arr.map(([k, v]) => (
                          <button key={k} className={`opt ${svcKey === k ? "on" : ""}`} onClick={() => { setSvc(v); setSvcKey(k); setDoc(v.docs.length === 1 ? v.docs[0] : null); setTime(null); setPseudo(!!v.pseudo); }}>
                            <span className="rad" /><span><b>{v.n}</b><small>{v.d}{v.note ? " · " + v.note : ""}</small></span><em>{fmtPrice(L, v.p, true)}</em>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </>)}
                {step === 1 && svc && (<>
                  <h3>Kod kog lekara?</h3>
                  <div className="opts">
                    {svc.docs.map((d) => { const f = firstFree(days, d, 1)[0]; return (
                      <button key={d} className={`opt ${doc === d ? "on" : ""}`} onClick={() => { setDoc(d); setTime(null); }}>
                        <span className="rad" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={DOCS[d].img} alt="" style={{ width: "3.1rem", height: "3.1rem", borderRadius: 10, objectFit: "cover", objectPosition: "50% 20%" }} />
                        <span><b>{L.team.docs[d].n}</b><small>{L.team.docs[d].r}{f ? ` · prvi termin ${dayBtn(f.d, lang)} ${f.d.getDate()}. u ${f.t}` : ""}</small></span>
                      </button>); })}
                  </div>
                </>)}
                {step === 2 && (<>
                  <h3>Izaberite termin</h3>
                  <div className="days">
                    {days.map((d) => (
                      <button key={d.toDateString()} className={`dy ${day?.toDateString() === d.toDateString() ? "on" : ""}`} onClick={() => { setDay(d); setTime(null); }}>
                        <small>{dayBtn(d, lang)}</small><b>{d.getDate()}</b>
                      </button>
                    ))}
                  </div>
                  <div className="slots">
                    {slots.map((s) => <button key={s.t} className={`slt num ${time === s.t ? "on" : ""}`} disabled={s.taken} onClick={() => setTime(s.t)} aria-label={s.taken ? `${s.t}, zauzeto` : s.t}>{s.t}</button>)}
                  </div>
                  <p className="muted" style={{ fontSize: ".83rem", marginTop: ".8rem" }}>{day?.getDay() === 6 ? "Subotom radimo od 10 do 14 h. " : ""}Precrtani termini su zauzeti.</p>
                </>)}
                {step === 3 && (<>
                  <h3>Još samo vaši podaci</h3>
                  <div className="form">
                    <div className={`fld ${tried && errName ? "bad" : ""}`}>
                      <label htmlFor="bk-n">{pseudo ? "Pseudonim" : "Ime i prezime"}</label>
                      <input id="bk-n" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={pseudo ? "npr. Luka" : "npr. Milica Stanojević"} autoComplete={pseudo ? "off" : "name"} />
                      {tried && errName && <span className="err">Unesite {pseudo ? "pseudonim" : "ime i prezime"}.</span>}
                    </div>
                    <div className={`fld ${tried && errPhone ? "bad" : ""}`}>
                      <label htmlFor="bk-p">Telefon</label>
                      <input id="bk-p" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} inputMode="tel" placeholder="064 123 45 67" autoComplete="tel" />
                      {tried && errPhone && <span className="err">Unesite broj telefona da bismo poslali potvrdu.</span>}
                    </div>
                    <div className="fld"><label htmlFor="bk-e">Email (opciono)</label><input id="bk-e" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} inputMode="email" placeholder="ime@primer.rs" autoComplete="email" /></div>
                    <div className="fld"><label htmlFor="bk-i">Osiguranje (opciono)</label>
                      <select id="bk-i" value={form.ins} onChange={(e) => setForm({ ...form, ins: e.target.value })}><option value="">Bez osiguranja</option>{CLINIC.insurers.map((x) => <option key={x}>{x}</option>)}</select>
                      <span className="h">Pre termina pozovite kontakt centar osiguranja radi odobrenja.</span></div>
                    <div className="fld w2"><label>Kako da vas podsetimo dan pre termina?</label>
                      <div style={{ display: "flex", gap: ".4rem" }}>{(["viber", "sms", "email"] as const).map((c) => <button key={c} className={`chip ${remind === c ? "on" : ""}`} onClick={() => setRemind(c)} style={{ height: "2.4rem", padding: "0 1rem" }}>{c === "viber" ? "Viber" : c === "sms" ? "SMS" : "Email"}</button>)}</div></div>
                    <button className="box w2" onClick={() => setPseudo(!pseudo)} aria-pressed={pseudo}><span className={`sw ${pseudo ? "on" : ""}`} /><span><b>Zakaži pod pseudonimom</b><small>Za preglede kod kojih želite punu diskreciju.</small></span></button>
                    <label className="box w2"><input type="file" className="vh-file" accept=".pdf,image/*" onChange={(e) => e.target.files?.[0] && setFile(e.target.files[0].name)} /><FileArrowUp size={22} color="var(--brand)" /><span><b>{file ?? "Priložite nalaz ili fotografiju"}</b><small>{file ? "Priloženo — u prototipu fajl ostaje na vašem uređaju, ne šalje se." : "PDF ili slika, do 10 MB. Opciono."}</small></span></label>
                  </div>
                  <p className="muted" style={{ fontSize: ".78rem", marginTop: ".9rem" }}>Slanjem se slažete sa obradom podataka — <a href="/privatnost" style={{ color: "var(--accent-ink)", fontWeight: 600 }}>uslovi prototipa</a>.</p>
                </>)}
              </div>
              <aside className="sum">
                <div className="mono muted" style={{ marginBottom: ".4rem" }}>Vaš termin</div>
                <div className={`li ${svc ? "" : "empty"}`}><Stethoscope size={18} /><span><b>{svc ? svc.n : "Usluga"}</b><small>{svc ? svc.d || "trajanje po dogovoru" : "nije izabrana"}</small></span></div>
                <div className={`li ${doc ? "" : "empty"}`}><User size={18} /><span><b>{doc ? L.team.docs[doc].n : "Lekar"}</b><small>{doc ? L.team.docs[doc].r : "nije izabran"}</small></span></div>
                <div className={`li ${time ? "" : "empty"}`}><CalendarBlank size={18} /><span><b>{time && day ? dayLong(day, lang) : "Datum"}</b><small>{time ? "u " + time : "nije izabran"}</small></span></div>
                <div className="li"><MapPin size={18} /><span><b>{CLINIC.address}</b><small>Vračar, Beograd</small></span></div>
                {extra && <div className="li"><Scan size={18} /><span><b>Odgovori iz testa</b><small>{extra}</small></span></div>}
                {file && <div className="li"><FileArrowUp size={18} /><span><b>Prilog</b><small>{file}</small></span></div>}
                <div className="tot"><span>Cena</span><span className="num">{svc ? fmtPrice(L, svc.p, true) : "—"}</span></div>
              </aside>
            </>
          )}
        </div>

        {step < 4 && (
          <div className="sh-f">
            <button className="btn btn-sm" onClick={back} style={{ visibility: step === 0 ? "hidden" : "visible", color: "var(--muted)" }}><ArrowLeft size={16} /> Nazad</button>
            <button className="btn btn-a" onClick={next} disabled={!can}>{step === 3 ? "Potvrdi termin" : "Dalje"} <ArrowRight size={18} className="arr" /></button>
          </div>
        )}
      </aside>
    </>
  );
}
