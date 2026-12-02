/* sr→en→ru→de→ar→sr walk. Usage: node tools/textreveal-langwalk.mjs [BASE] [route]
 * Two assertions per switch:
 *  STRICT (+250ms after the click, before IO re-delivery): .reveal-word count===0
 *    and pending===0 — proves setLang's restoreAll() merged everything back
 *    into whole text nodes before React re-rendered. (A few hundred ms later
 *    the rescan legitimately re-splits in-viewport copy, so strictness is
 *    only checked in this window — that is the contract's "text whole".)
 *  SETTLED (+3500ms): zero pending, zero invisible-copy — nothing stuck hidden.
 */
import { chromium } from "playwright-core";
const BASE = process.argv[2] || "http://localhost:3171";
const ROUTE = process.argv[3] || "/";
const SWITCHES = [0, 1, 2, 3, 4, 0];            // .util .lang button DOM order = sr,en,ru,de,ar
const NAMES = ["sr", "en", "ru", "de", "ar", "sr"];
const B = await chromium.launch({ executablePath: "/opt/playwright/chromium-1255/chrome-linux64/chrome" });
const p = await (await B.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto(BASE + ROUTE, { waitUntil: "networkidle" });
let fail = 0;
const strict = async (label) => {
  const r = await p.evaluate(() => ({
    words: document.querySelectorAll(".reveal-word").length,
    pending: document.querySelectorAll('[data-reveal-state="pending"]').length,
  }));
  const ok = r.words === 0 && r.pending === 0;
  console.log(label, "strict(restored):", ok ? "OK" : "FAIL", JSON.stringify(r));
  if (!ok) fail++;
};
const NOT_OURS = '.util,.hdr,.ribbon,.mbar,.drawer,.sheet,.footer,.rv,.band,input,textarea,select,label,.drop,.toast,.btn,.chip,.sr-only,.peek,[class*="maplibregl"],[data-reveal="off"],[data-reveal="off"] *';
// only copy DUE for reveal (its rect passed the enter line, or we are at max
// scroll) must be visible; content below the line is legitimately still waiting
const settled = async (label, wantDir) => {
  const r = await p.evaluate(([NOT_OURS]) => {
    const due = (e) => { const b = e.getBoundingClientRect(); if (b.height <= 0) return false; return scrollY + innerHeight >= document.documentElement.scrollHeight - 2 || b.top < innerHeight * 0.85; };
    return {
      pending: document.querySelectorAll('[data-reveal-state="pending"]').length,
      dir: document.documentElement.dir,
      invisible: [...document.querySelectorAll("*")].filter((e) => e.offsetParent && e.textContent.trim() && getComputedStyle(e).opacity === "0" && !e.closest(NOT_OURS) && due(e)).length,
    };
  }, [NOT_OURS]);
  const ok = r.pending === 0 && r.invisible === 0 && r.dir === wantDir;
  console.log(label, "settled:", ok ? "OK" : "FAIL", JSON.stringify(r));
  if (!ok) fail++;
};
for (let i = 0; i < SWITCHES.length; i++) {
  const name = NAMES[i];
  await p.locator(".util .lang button").nth(SWITCHES[i]).click();
  await p.waitForTimeout(250);
  await strict(`${name} @top`);
  await p.waitForTimeout(3300); // settled = ~+3550ms: hold(400) + full stagger(~2.3s) must be done
  await settled(`${name} @top`, name === "ar" ? "rtl" : "ltr");
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await p.waitForTimeout(3500);
  await settled(`${name} @bottom`, name === "ar" ? "rtl" : "ltr");
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(800);
}
// ar split-integrity: words must be whole Arabic words, never chars
await p.locator(".util .lang button").nth(4).click();          // back to AR
await p.evaluate(async () => { const H = document.body.scrollHeight; for (let y = 0; y <= H; y += innerHeight / 2) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 220)); } });
await p.waitForTimeout(2000);
const rtl = await p.evaluate(() => {
  const hosts = [...document.querySelectorAll('[data-reveal-state="revealed"]')];
  let hostsChecked = 0, badHosts = 0; const detail = [];
  for (const h of hosts) {
    const ws = [...h.querySelectorAll(".reveal-word")].filter((w) => w.closest("[data-reveal-state]") === h); // owned by THIS host
    const all = [...h.querySelectorAll(".reveal-word")];
    if (!all.length) continue;
    hostsChecked++;
    const whole = (h.textContent || "").trim().match(/\S+/g) || [];
    if (ws.length !== whole.length) {
      badHosts++;
      if (detail.length < 3) detail.push({ el: h.tagName + "." + (h.className?.toString?.() || "").slice(0, 30), owned: ws.length, total: all.length, tokens: whole.length, words: all.slice(0, 8).map((w) => w.textContent) });
    }
  }
  return { dir: document.documentElement.dir, hostsChecked, badHosts, detail };
});
console.log("AR integrity:", JSON.stringify(rtl), rtl.dir === "rtl" && rtl.badHosts === 0 && rtl.hostsChecked > 3 ? "OK" : "FAIL");
if (rtl.dir !== "rtl" || rtl.badHosts !== 0 || rtl.hostsChecked <= 3) fail++;
await B.close();
process.exit(fail ? 1 : 0);
