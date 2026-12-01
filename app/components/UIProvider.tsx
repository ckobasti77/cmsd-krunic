"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Info } from "@phosphor-icons/react";
import type { Service } from "@/lib/data";
import { restoreAll } from "@/lib/textReveal";
import BookingSheet, { type BookingOpts } from "./BookingSheet";

export type Lang = "sr" | "en" | "ru" | "de" | "ar";

// DRY: single source for the switcher; Header imports it
export const LANGS: Lang[] = ["sr", "en", "ru", "de", "ar"];
type UI = {
  book: (svc?: string | Service | null, opts?: BookingOpts) => void;
  toast: (msg: string) => void;
  lang: Lang;
  setLang: (l: Lang) => void;
};
const Ctx = createContext<UI>({ book: () => {}, toast: () => {}, lang: "sr", setLang: () => {} });
export const useUI = () => useContext(Ctx);

export default function UIProvider({ children }: { children: React.ReactNode }) {
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [lang, setLangS] = useState<Lang>("sr"); // SSR always sr; stored choice applied in effect (no hydration mismatch)
  // CRITICAL: set the <html> attributes SYNCHRONOUSLY inside setLang (event handler).
  // LangView remounts children, and child useGSAP effects run BEFORE parent effects —
  // if dir is set in a useEffect here, entrance animations read a stale dir on switch.
  const setLang = useCallback((l: Lang) => {
    // TEXT-REVEAL CONTRACT (#1 failure mode): merge every split copy back into
    // whole text nodes SYNCHRONOUSLY before the state update, so React re-renders
    // whole nodes (a pending reveal-word span surviving a text swap strands the
    // old text in a span and mixes languages). The MutationObserver rescan then
    // re-reveals in-viewport copy word-by-word after the commit.
    restoreAll();
    setLangS(l);
    try { localStorage.setItem("cmsd:lang", l); } catch {}
    const el = document.documentElement;
    el.lang = l;
    el.dir = l === "ar" ? "rtl" : "ltr";
  }, []);
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("cmsd:lang"); } catch {}
    if (saved && (LANGS as readonly string[]).includes(saved)) setLangS(saved as Lang);
  }, []);
  useEffect(() => {
    // load-time only: also sets dir for the localStorage-restored value
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const [req, setReq] = useState<{ svc: string | Service | null; opts: BookingOpts; n: number } | null>(null);

  const toast = useCallback((m: string) => {
    setMsg(m); setShow(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setShow(false), 3000);
  }, []);
  const book = useCallback((svc?: string | Service | null, opts: BookingOpts = {}) => {
    setReq((r) => ({ svc: svc ?? null, opts, n: (r?.n ?? 0) + 1 }));
  }, []);

  useEffect(() => () => clearTimeout(t.current), []);

  return (
    <Ctx.Provider value={{ book, toast, lang, setLang }}>
      {children}
      <BookingSheet request={req} onClose={() => setReq(null)} />
      <div className={`toast ${show ? "show" : ""}`} role="status" aria-live="polite"><Info size={18} /> <span>{msg}</span></div>
    </Ctx.Provider>
  );
}
