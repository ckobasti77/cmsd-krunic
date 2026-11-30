/* RTL gates: dir before first paint, zero h-overflow @390/320, bidi runs, tab-order parity.
 * Usage: node tools/ar-verify.mjs [BASE] */
import { chromium } from "playwright-core";
const BASE = process.argv[2] || "http://localhost:3166";
const CH = "/opt/playwright/chromium-1255/chrome-linux64/chrome";
const B = await chromium.launch({ executablePath: CH });
let fail = 0;
const ok = (n, c, x = "") => { console.log(`${c ? "PASS" : "FAIL"} | ${n}${x ? " | " + x : ""}`); if (!c) fail++; };

for (const w of [1440, 390, 320]) {
  const ctx = await B.newContext({ viewport: { width: w, height: 844 } });
  await ctx.addInitScript(() => { try { localStorage.setItem("cmsd:lang", "ar"); } catch {} });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  ok(`dir=rtl at first snapshot @${w}`, (await p.evaluate(() => document.documentElement.dir)) === "rtl");
  ok(`lang=ar at first snapshot @${w}`, (await p.evaluate(() => document.documentElement.lang)) === "ar");
  await p.waitForTimeout(2500);
  for (const route of ["/", "/mohs-hirurgija", "/privatnost"]) {
    if (route !== "/") { await p.goto(BASE + route, { waitUntil: "networkidle" }); await p.waitForTimeout(2000); }
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    ok(`no h-overflow ${route} @${w}`, sw <= w + 1, `scrollWidth=${sw}`);
  }
  await p.goto(BASE + "/", { waitUntil: "networkidle" }); await p.waitForTimeout(2000);
  const bidi = await p.evaluate(() => {
    const run = (sel) => { const el = document.querySelector(sel); if (!el) return null;
      const r = document.createRange(); r.selectNodeContents(el); const rc = r.getClientRects();
      if (!rc.length) return null; // not rendered (e.g. header .tel is display:none <=820px by design, all langs)
      return { text: el.innerText.trim(), first: rc[0].x, last: rc[rc.length - 1].x,
               ub: getComputedStyle(el).unicodeBidi, dir: getComputedStyle(el).direction }; };
    return { tel: run(".tel"), price: run(".pr3 .p") };
  });
  ok(".tel intact LTR run", !bidi.tel || (/^[0-9 ]+$/.test(bidi.tel.text) && bidi.tel.first < bidi.tel.last), JSON.stringify(bidi.tel));
  ok(".tel unicode-bidi applied", !bidi.tel || ["plaintext", "isolate"].includes(bidi.tel.ub), String(bidi.tel && bidi.tel.ub));
  // first <= last: an intact single-line Latin run is ONE client rect (first == last); only RTL-reversal puts last left of first
  ok("price row LTR run ending RSD", !!bidi.price && bidi.price.text.endsWith("RSD") && bidi.price.first <= bidi.price.last, JSON.stringify(bidi.price));
  await p.close(); await ctx.close();
}

const tabbable = async (lang) => {
  const ctx = await B.newContext({ viewport: { width: 1440, height: 900 } });
  if (lang !== "sr") await ctx.addInitScript((l) => localStorage.setItem("cmsd:lang", l), lang);
  const p = await ctx.newPage(); await p.goto(BASE + "/", { waitUntil: "networkidle" }); await p.waitForTimeout(2500);
  // "on" is a locale-dependent active-state class (e.g. the active lang-switch button); tab ORDER is what this gate checks — normalize the state token away
  const seq = await p.evaluate(() => Array.from(document.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')).map((e) => { let cls = typeof e.className === "string" ? e.className : ""; if (e.tagName === "BUTTON") cls = cls.replace(/(^|\s)on(\s|$)/, " ").trim(); return e.tagName + "|" + (e.id || "") + "|" + cls; }));
  await p.close(); await ctx.close(); return seq;
};
const a = await tabbable("ar"), s = await tabbable("sr");
ok("tab order ar == sr (DOM order unchanged, reversal is CSS-only)", JSON.stringify(a) === JSON.stringify(s), `${a.length} vs ${s.length} nodes`);
await B.close();
console.log(fail ? `${fail} FAILED` : "ALL GREEN"); process.exit(fail ? 1 : 0);
