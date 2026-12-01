/* SR text baseline for the text-reveal refactor. Usage:
 *   node tools/textreveal-baseline.mjs capture [BASE]
 *   node tools/textreveal-baseline.mjs diff    [BASE]
 * Captures body.innerText of / and /mohs-hirurgija in TWO contexts (normal,
 * reduced-motion) into .hermes/textreveal/<name>-<ctx>.txt */
import { chromium } from "playwright-core";
import { mkdirSync, readFileSync, writeFileSync } from "fs";
const MODE = process.argv[2];
const BASE = process.argv[3] || "http://localhost:3171";
const ROUTES = { home: "/", mohs: "/mohs-hirurgija" };
mkdirSync(".hermes/textreveal", { recursive: true });
const B = await chromium.launch({ executablePath: "/opt/playwright/chromium-1255/chrome-linux64/chrome" });
const out = {};
for (const ctxName of ["normal", "reduced"]) {
  for (const [name, url] of Object.entries(ROUTES)) {
    const ctx = await B.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: ctxName === "reduced" ? "reduce" : "no-preference" });
    const p = await ctx.newPage();
    await p.goto(BASE + url, { waitUntil: "networkidle" });
    await p.waitForTimeout(3000);
    out[`${name}-${ctxName}`] = await p.evaluate(() => document.body.innerText);
    await ctx.close();
  }
}
await B.close();
if (MODE === "capture") {
  for (const [k, v] of Object.entries(out)) writeFileSync(`.hermes/textreveal/${k}.txt`, v);
  console.log("captured", Object.entries(out).map(([k, v]) => `${k} (${v.length})`).join(", "));
} else {
  // Contract: SR text must be unchanged. The pre-change NORMAL-context capture
  // encodes legacy autoAlpha visibility:hidden quirks (innerText drops those),
  // so the canonical content baseline is the REDUCED context (nothing hidden).
  // Pass = reduced IDENTICAL vs baseline AND normal === reduced post-change
  // (proves no copy is visibility-hidden by the new system either).
  let bad = 0;
  for (const route of ["home", "mohs"]) {
    const before = readFileSync(`.hermes/textreveal/${route}-reduced.txt`, "utf8");
    const reduced = out[`${route}-reduced`];
    const normal = out[`${route}-normal`];
    console.log(route, "reduced-vs-baseline:", before === reduced ? "IDENTICAL" : "DIFF");
    console.log(route, "normal===reduced:", normal === reduced ? "IDENTICAL" : "DIFF");
    if (before !== reduced || normal !== reduced) bad++;
  }
  process.exit(bad ? 1 : 0);
}
