"use client";
import { useEffect, useState } from "react";
import type { DocKey } from "./data";

export const DN = ["Ned", "Pon", "Uto", "Sre", "Čet", "Pet", "Sub"];
const DL = ["nedelja", "ponedeljak", "utorak", "sreda", "četvrtak", "petak", "subota"];
const MN = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "avg", "sep", "okt", "nov", "dec"];
const MF = ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

export const dayShort = (d: Date) => `${DN[d.getDay()]} ${d.getDate()}. ${MN[d.getMonth()]}`;
export const dayLong = (d: Date) => `${cap(DL[d.getDay()])}, ${d.getDate()}. ${MF[d.getMonth()]}`;
export const dayMid = (d: Date) => `${cap(DL[d.getDay()])}, ${d.getDate()}. ${MN[d.getMonth()]}`;

export function buildDays(n = 8): Date[] {
  const out: Date[] = [];
  const d = new Date();
  const now = new Date();
  d.setHours(0, 0, 0, 0);
  if (now.getHours() >= 18 || d.getDay() === 0) d.setDate(d.getDate() + 1);
  while (out.length < n) {
    if (d.getDay() !== 0) out.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return out;
}

function rng(s: string) {
  let h = 2166136261;
  for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
    return (h >>> 0) / 4294967296;
  };
}

export type Slot = { t: string; taken: boolean };
export function slotsFor(day: Date, doc: DocKey, first: boolean): Slot[] {
  const end = day.getDay() === 6 ? 14 : 20;
  const r = rng(day.toDateString() + doc);
  const out: Slot[] = [];
  for (let m = 600; m <= end * 60 - 45; m += 45)
    out.push({ t: `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`, taken: r() < (first ? 0.68 : 0.42) });
  return out;
}

export function firstFree(days: Date[], doc: DocKey = "ma", n = 3) {
  const res: { d: Date; t: string }[] = [];
  for (const [i, d] of days.entries()) for (const s of slotsFor(d, doc, i === 0)) if (!s.taken) { res.push({ d, t: s.t }); if (res.length >= n) return res; }
  return res;
}

/** Dates are computed only in the browser, so the prerendered shell never depends on the clock. */
export function useDays() {
  const [days, setDays] = useState<Date[]>([]);
  useEffect(() => { const id = requestAnimationFrame(() => setDays(buildDays())); return () => cancelAnimationFrame(id); }, []);
  return days;
}
