"use client";
import { useUI } from "./UIProvider";
/** Remount the animated subtree on language change so the word-reveal engine
 *  re-splits headings from the new locale's text. display:contents keeps
 *  layout identical to a bare child. */
export default function LangView({ children }: { children: React.ReactNode }) {
  const { lang } = useUI();
  return <div key={lang} style={{ display: "contents" }}>{children}</div>;
}
