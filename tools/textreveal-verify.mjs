/* Scroll-sweep + invariant audit for the text-reveal system.
 * Usage: node tools/textreveal-verify.mjs [BASE] [route] [--reduced]
 * Invariants after a full scroll sweep + settle:
 *   invisible-copy == 0   (no element with text stuck at opacity 0)
 *   pending == 0          (no [data-reveal-state="pending"] left behind)
 *   reduced mode: reveal-word spans == 0 (no split, no hiding CSS)     */
import { chromium } from "playwright-core";
const BASE = process.argv[2] || "http://localhost:3171";
const ROUTE = process.argv[3] || "/";
const REDUCED = process.argv.includes("--reduced");
// copy we never own (mirrors skipSelector): their visibility is not ours to audit
const NOT_OURS = '.util,.hdr,.ribbon,.mbar,.drawer,.sheet,.footer,.rv,.band,input,textarea,select,label,.drop,.toast,.btn,.chip,.sr-only,.peek,[class*="maplibregl"],[data-reveal="off"],[data-reveal="off"] *';
const B = await chromium.launch({ executablePath: "/opt/playwright/chromium-1255/chrome-linux64/chrome" });
const ctx = await B.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: REDUCED ? "reduce" : "no-preference" });
const p = await ctx.newPage();
const consoleMsgs = [];
p.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") consoleMsgs.push(`${m.type()}: ${m.text().slice(0, 160)}`); });
p.on("pageerror", (e) => consoleMsgs.push("pageerror: " + String(e).slice(0, 160)));
await p.goto(BASE + ROUTE, { waitUntil: "networkidle" });
await p.evaluate(async () => {
  const H = document.body.scrollHeight;
  for (let y = 0; y <= H; y += innerHeight / 2) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 250));
  }
});
await p.waitForTimeout(3500); // let the last tweens finish
const inv = await p.evaluate((NOT_OURS) => [...document.querySelectorAll("*")]
  .filter((e) => e.offsetParent && e.textContent.trim() && getComputedStyle(e).opacity === "0" && !e.closest(NOT_OURS))
  .map((e) => e.tagName + "." + (e.className && e.className.toString ? e.className.toString().split(" ").join(".") : "")), NOT_OURS);
const pending = await p.evaluate(() => document.querySelectorAll('[data-reveal-state="pending"]').length);
const words = await p.evaluate(() => document.querySelectorAll(".reveal-word").length);
const claimed = await p.evaluate(() => document.querySelectorAll("[data-reveal-state]").length);
console.log(ROUTE, "invisible-copy:", inv.length);
inv.slice(0, 25).forEach((x) => console.log("  ", x));
console.log(ROUTE, "pending:", pending, "claimed:", claimed, "reveal-words:", words);
console.log(ROUTE, "console:", consoleMsgs.length ? consoleMsgs : "clean");
let bad = inv.length || pending;
if (REDUCED && words !== 0) { console.log(ROUTE, "REDUCED: expected 0 reveal-word spans, got", words); bad = 1; }
if (!REDUCED && claimed === 0) { console.log(ROUTE, "engine never claimed anything — FAIL"); bad = 1; }
await B.close();
process.exit(bad ? 1 : 0);
