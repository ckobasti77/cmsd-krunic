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
    const body = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//CMSD prototip//SR\r\nBEGIN:VEVENT\r\nUID:${code}@cmsd-prototip\r\nDTSTART:${f(d)}\r\nDTEND:${f(e)}\r\nSUMMARY:${L.booking.icsSummary(svc.n)}\r\nLOCATION:${CLINIC.address}, Beograd\r\nDESCRIPTION:${L.team.docs[doc].n}\r\nEND:VEVENT\r\nEND:VCALENDAR`;
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body], { type: "text/calendar" })); a.download = "CMSD-termin.ics"; a.click();
  };

  const slots = day && doc ? slotsFor(day, doc, days[0]?.toDateString() === day.toDateString()) : [];

  return (
    <>
      <div className={`ov ${open ? "open" : ""}`} onClick={onClose} aria-hidden />
      {/* text-reveal opted OUT: the whole .sheet is in skipSelector — dialog copy
          (incl. this close button) must be readable the instant it opens. */}
      <aside ref={panel} className={`sheet ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-label={L.booking.sheetAria} aria-hidden={!open} inert={!open}>
        <div className="sh-h">
          {step < 4 ? (
            <div className="steps">
              {L.booking.steps.map((s, i) => (
                <span key={s} className={`stp ${i < step ? "done" : i === step ? "cur" : ""}`}><i>{i < step ? <Check size={13} weight="bold" /> : i + 1}</i><span>{s}</span></span>
              ))}
            </div>
          ) : <span className="mono muted">{L.booking.doneLabel}</span>}
          <button className="x" onClick={onClose} aria-label={L.booking.close}><X size={18} /></button>
        </div>

        <div className="sh-b">
          {step === 4 && svc && doc && day && time ? (
            <div className="done">
              <div className="tick"><Check size={30} weight="bold" /></div>
              <h3 className="h" style={{ fontSize: "2.6rem", marginTop: "1rem" }}>{L.booking.seeYou(weekdayWord(day, lang))}</h3>
              <p className="muted" style={{ fontSize: ".85rem", marginTop: ".35rem" }}>{L.booking.protoSmall}</p>
              <p className="muted">{L.booking.confirmVia(remind === "viber" ? "Viber" : remind === "sms" ? "SMS" : L.booking.mejl)}</p>
              <div className="ticket">
                <div className="th mono"><span>{L.booking.ticketHead}</span><span>#{code}</span></div>
                <div className="big">{dayLong(day, lang)}</div>
                <div style={{ color: "var(--accent-ink)", fontWeight: 600, marginBottom: ".6rem" }}>{L.booking.atTime(time)}</div>
                <div className="li"><Stethoscope size={18} /><span><b>{svc.n}</b><br /><small className="muted">{L.team.docs[doc].n}</small></span></div>
                <div className="li"><MapPin size={18} /><span><b>{CLINIC.address}, Vračar</b></span></div>
                {pseudo && <div className="li"><LockSimple size={18} /><span><b>{L.booking.pseudoLine(form.name)}</b></span></div>}
                <div className="li"><CreditCard size={18} /><span><b>{fmtPrice(L, svc.p, true)}</b><br /><small className="muted">{form.ins ? L.booking.polisaLabel + form.ins : L.booking.payAtCenter}</small></span></div>
              </div>
              <p className="muted" style={{ fontSize: ".83rem", marginTop: "1.1rem" }}>{L.booking.protoBig}</p>
              <div style={{ display: "flex", gap: ".6rem", justifyContent: "center", marginTop: "1.4rem", flexWrap: "wrap" }}>
                <button className="btn btn-i" onClick={ics}><CalendarPlus size={18} /> {L.booking.addToCal}</button>
                <button className="btn btn-o" onClick={onClose}>{L.booking.backToSite}</button>
              </div>
            </div>
          ) : (
            <>
              <div className="pane">
                {step === 0 && (<>
                  <h3>{L.booking.step0H}</h3>
                  {Object.entries(groups).map(([g, arr]) => (
                    <div key={g}>
                      <div className="grp">{g}</div>
                      <div className="opts" style={{ margin: 0 }}>
                        {arr.map(([k, v]) => (
                          <button key={k} className={`opt ${svcKey === k ? "on" : ""}`} onClick={() => { setSvc(v); setSvcKey(k); setDoc(v.docs.length === 1 ? v.docs[0] : null); setTime(null); setPseudo(!!v.pseudo); }}>
                            <span className="rad" /><span><b>{v.n}</b><small>{v.d}{v.note ? L.booking.noteSep + v.note : ""}</small></span><em>{fmtPrice(L, v.p, true)}</em>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </>)}
                {step === 1 && svc && (<>
                  <h3>{L.booking.step1H}</h3>
                  <div className="opts">
                    {svc.docs.map((d) => { const f = firstFree(days, d, 1)[0]; return (
                      <button key={d} className={`opt ${doc === d ? "on" : ""}`} onClick={() => { setDoc(d); setTime(null); }}>
                        <span className="rad" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={DOCS[d].img} alt="" style={{ width: "3.1rem", height: "3.1rem", borderRadius: 10, objectFit: "cover", objectPosition: "50% 20%" }} />
                        <span><b>{L.team.docs[d].n}</b><small>{L.team.docs[d].r}{f ? L.booking.firstTerm(dayBtn(f.d, lang), f.d.getDate(), f.t) : ""}</small></span>
                      </button>); })}
                  </div>
                </>)}
                {step === 2 && (<>
                  <h3>{L.booking.step2H}</h3>
                  <div className="days">
                    {days.map((d) => (
                      <button key={d.toDateString()} className={`dy ${day?.toDateString() === d.toDateString() ? "on" : ""}`} onClick={() => { setDay(d); setTime(null); }}>
                        <small>{dayBtn(d, lang)}</small><b>{d.getDate()}</b>
                      </button>
                    ))}
                  </div>
                  <div className="slots">
                    {slots.map((s) => <button key={s.t} className={`slt num ${time === s.t ? "on" : ""}`} disabled={s.taken} onClick={() => setTime(s.t)} aria-label={s.taken ? L.booking.takenAria(s.t) : s.t}>{s.t}</button>)}
                  </div>
                  <p className="muted" style={{ fontSize: ".83rem", marginTop: ".8rem" }}>{day?.getDay() === 6 ? L.booking.satNote : ""}{L.booking.strikeNote}</p>
                </>)}
                {step === 3 && (<>
                  <h3>{L.booking.step3H}</h3>
                  <div className="form">
                    <div className={`fld ${tried && errName ? "bad" : ""}`}>
                      <label htmlFor="bk-n">{pseudo ? L.booking.fPseudo : L.booking.fName}</label>
                      <input id="bk-n" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={pseudo ? L.booking.phPseudo : L.booking.phName} autoComplete={pseudo ? "off" : "name"} />
                      {tried && errName && <span className="err">{L.booking.errName(pseudo ? L.booking.errWhatPseudo : L.booking.errWhatName)}</span>}
                    </div>
                    <div className={`fld ${tried && errPhone ? "bad" : ""}`}>
                      <label htmlFor="bk-p">{L.booking.fPhone}</label>
                      <input id="bk-p" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} inputMode="tel" placeholder={L.booking.phPhone} autoComplete="tel" />
                      {tried && errPhone && <span className="err">{L.booking.errPhone}</span>}
                    </div>
                    <div className="fld"><label htmlFor="bk-e">{L.booking.fEmail}</label><input id="bk-e" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} inputMode="email" placeholder={L.booking.phEmail} autoComplete="email" /></div>
                    <div className="fld"><label htmlFor="bk-i">{L.booking.fIns}</label>
                      <select id="bk-i" value={form.ins} onChange={(e) => setForm({ ...form, ins: e.target.value })}><option value="">{L.booking.noInsurance}</option>{CLINIC.insurers.map((x) => <option key={x}>{x}</option>)}</select>
                      <span className="h">{L.booking.insHint}</span></div>
                    <div className="fld w2"><label>{L.booking.remindQ}</label>
                      <div style={{ display: "flex", gap: ".4rem" }}>{(["viber", "sms", "email"] as const).map((c) => <button key={c} className={`chip ${remind === c ? "on" : ""}`} onClick={() => setRemind(c)} style={{ height: "2.4rem", padding: "0 1rem" }}>{c === "viber" ? "Viber" : c === "sms" ? "SMS" : "Email"}</button>)}</div></div>
                    <button className="box w2" onClick={() => setPseudo(!pseudo)} aria-pressed={pseudo}><span className={`sw ${pseudo ? "on" : ""}`} /><span><b>{L.booking.pseudoB}</b><small>{L.booking.pseudoS}</small></span></button>
                    <label className="box w2"><input type="file" className="vh-file" accept=".pdf,image/*" onChange={(e) => e.target.files?.[0] && setFile(e.target.files[0].name)} /><FileArrowUp size={22} color="var(--brand)" /><span><b>{file ?? L.booking.fileB}</b><small>{file ? L.booking.fileSAttached : L.booking.fileSHint}</small></span></label>
                  </div>
                  <p className="muted" style={{ fontSize: ".78rem", marginTop: ".9rem" }}>{L.booking.consentA}<a href="/privatnost" style={{ color: "var(--accent-ink)", fontWeight: 600 }}>{L.booking.consentLink}</a>.</p>
                </>)}
              </div>
              <aside className="sum">
                <div className="mono muted" style={{ marginBottom: ".4rem" }}>{L.booking.sumTitle}</div>
                <div className={`li ${svc ? "" : "empty"}`}><Stethoscope size={18} /><span><b>{svc ? svc.n : L.booking.sumSvc}</b><small>{svc ? svc.d || L.booking.byArrangement : L.booking.notSelectedFem}</small></span></div>
                <div className={`li ${doc ? "" : "empty"}`}><User size={18} /><span><b>{doc ? L.team.docs[doc].n : L.booking.sumDoc}</b><small>{doc ? L.team.docs[doc].r : L.booking.notSelectedMasc}</small></span></div>
                <div className={`li ${time ? "" : "empty"}`}><CalendarBlank size={18} /><span><b>{time && day ? dayLong(day, lang) : L.booking.sumDate}</b><small>{time ? L.booking.atTime(time) : L.booking.notSelectedMasc}</small></span></div>
                <div className="li"><MapPin size={18} /><span><b>{CLINIC.address}</b><small>{L.booking.locShort}</small></span></div>
                {extra && <div className="li"><Scan size={18} /><span><b>{L.booking.quizLabel}</b><small>{extra}</small></span></div>}
                {file && <div className="li"><FileArrowUp size={18} /><span><b>{L.booking.attachLabel}</b><small>{file}</small></span></div>}
                <div className="tot"><span>{L.booking.sumPrice}</span><span className="num">{svc ? fmtPrice(L, svc.p, true) : L.booking.noPrice}</span></div>
              </aside>
            </>
          )}
        </div>

        {step < 4 && (
          <div className="sh-f">
            <button className="btn btn-sm" onClick={back} style={{ visibility: step === 0 ? "hidden" : "visible", color: "var(--muted)" }}><ArrowLeft size={16} className="arr" /> {L.booking.back}</button>
            <button className="btn btn-a" onClick={next} disabled={!can}>{step === 3 ? L.booking.confirm : L.booking.next} <ArrowRight size={18} className="arr" /></button>
          </div>
        )}
      </aside>
    </>
  );
}
