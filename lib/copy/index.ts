import type { Lang } from "@/app/components/UIProvider";
import sr from "./sr";
import en from "./en";
import ru from "./ru";
import de from "./de";
import ar from "./ar";

export type Copy = typeof sr;
const RAW: Record<Lang, unknown> = { sr, en, ru, de, ar };
const warn = (p: string) => { if (process.env.NODE_ENV !== "production") console.warn(`[i18n] missing key: ${p}`); };

function merge<F>(base: F, over: unknown, path: string): F {
  if (typeof base === "function") return (typeof over === "function" ? (over as F) : (warn(path), base));
  if (over == null) { warn(path); return base; }
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) { warn(path); return base; }
    if (over.length !== base.length) warn(`${path} (length ${over.length}, expected ${base.length})`);
    return base.map((v, i) => merge(v, over[i], `${path}[${i}]`)) as unknown as F;
  }
  if (typeof base === "object" && typeof over === "object") {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(base as Record<string, unknown>))
      out[k] = merge((base as Record<string, unknown>)[k], (over as Record<string, unknown>)[k], `${path}${path ? "." : ""}${k}`);
    return out as F;
  }
  if (typeof over !== typeof base) { warn(path); return base; }
  return over as F;
}

const cache = new Map<Lang, Copy>();
export function dictFor(lang: Lang): Copy {
  if (!cache.has(lang)) cache.set(lang, lang === "sr" ? sr : merge(sr, RAW[lang], ""));
  return cache.get(lang)!;
}
export const fmtPrice = (L: Copy, p: import("@/lib/data").Price, from = false): string =>
  p == null ? L.common.naUpit
  : Array.isArray(p) ? `${from ? L.common.od : ""}${p[0].toLocaleString("de-DE")}${from ? "" : L.common.do + p[1].toLocaleString("de-DE")} RSD`
  : `${p.toLocaleString("de-DE")} RSD`;
