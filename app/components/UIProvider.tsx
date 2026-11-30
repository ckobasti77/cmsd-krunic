"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Info } from "@phosphor-icons/react";
import type { Service } from "@/lib/data";
import BookingSheet, { type BookingOpts } from "./BookingSheet";

export type Lang = "sr" | "en" | "ru" | "de";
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
  const [lang, setLangS] = useState<Lang>("sr");
  // NB: documentElement.lang stays "sr" on purpose — EN covers only header/hero/booking keys.
  const setLang = useCallback((l: Lang) => { setLangS(l); }, []);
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
