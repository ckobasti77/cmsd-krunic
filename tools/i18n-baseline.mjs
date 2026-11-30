/* SR text baseline for the i18n refactor. Usage:
 *   node tools/i18n-baseline.mjs capture [BASE]   -> writes .hermes/i18n/<route>.txt
 *   node tools/i18n-baseline.mjs diff    [BASE]   -> diffs disk vs live, prints IDENTICAL or a unified diff
 */
import { chromium } from "playwright-core";
import { mkdirSync, readFileSync, writeFileSync } from "fs";
const MODE = process.argv[2];
const BASE = process.argv[3] || "http://localhost:3155";
const ROUTES = { home: "/", mohs: "/mohs-hirurgija", priv: "/privatnost" };
mkdirSync(".hermes/i18n", { recursive: true });
const B = await chromium.launch({ executablePath: "/opt/playwright/chromium-1255/chrome-linux64/chrome" });
const out = {};
for (const [name, url] of Object.entries(ROUTES)) {
  const p = await (await B.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  await p.goto(BASE + url, { waitUntil: "networkidle" });
  await p.waitForTimeout(2500); // hydration + useDays rAF
  out[name] = await p.evaluate(() => document.body.innerText);
  await p.close();
}
await B.close();
if (MODE === "capture") {
  for (const [k, v] of Object.entries(out)) writeFileSync(`.hermes/i18n/${k}.txt`, v);
  console.log("captured", Object.keys(out).map((k) => `${k} (${out[k].length} chars)`).join(", "));
} else {
  let bad = 0;
  for (const [k, v] of Object.entries(out)) {
    const before = readFileSync(`.hermes/i18n/${k}.txt`, "utf8");
    if (before === v) { console.log(k, "IDENTICAL"); continue; }
    bad++;
    const a = before.split("\n"), b = v.split("\n");
    for (let i = 0; i < Math.max(a.length, b.length); i++)
      if (a[i] !== b[i]) console.log(`${k} L${i + 1}:\n  - ${a[i]}\n  + ${b[i]}`);
  }
  console.log(bad ? `DIFF in ${bad} route(s)` : "IDENTICAL");
  process.exit(bad ? 1 : 0);
}
