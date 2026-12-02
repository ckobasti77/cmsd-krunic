/* Baseline: GSAP console warnings + BEFORE screenshots. Usage: node tools/baseline-check.mjs [BASE] */
import { chromium } from "playwright-core";
const BASE = process.argv[2] || "http://localhost:3141";
const B = await chromium.launch({ executablePath: "/opt/playwright/chromium-1255/chrome-linux64/chrome" });
for (const url of ["/", "/mohs-hirurgija"]) {
  const p = await (await B.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const warns = [];
  p.on("console", (m) => { if (m.text().includes("Element not found")) warns.push(m.text()); });
  await p.goto(BASE + url, { waitUntil: "networkidle" });
  await p.waitForTimeout(2500);
  console.log(url, "->", warns.length, "warnings");
  for (const w of [...new Set(warns)]) console.log("   ", w.slice(0, 120));
  await p.close();
}
// screenshots
const c1 = await B.newContext({ viewport: { width: 1440, height: 900 } });
const p1 = await c1.newPage();
await p1.goto(BASE + "/mohs-hirurgija", { waitUntil: "networkidle" });
await p1.screenshot({ path: ".hermes/shots/mohs-hero-1440-BEFORE.png" });
await p1.goto(BASE + "/", { waitUntil: "networkidle" });
await p1.locator("#cene").scrollIntoViewIfNeeded();
await p1.waitForTimeout(600);
await p1.screenshot({ path: ".hermes/shots/header-prices-BEFORE.png" });
const c2 = await B.newContext({ viewport: { width: 390, height: 844 } });
const p2 = await c2.newPage();
await p2.goto(BASE + "/", { waitUntil: "networkidle" });
await p2.screenshot({ path: ".hermes/shots/home-hero-390-BEFORE.png" });
const hit = await p2.evaluate(() => {
  const r = (s) => document.querySelector(s)?.getBoundingClientRect();
  const slot = r(".slot");
  const ov = (a, b) => a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  return { slotVsH1: ov(slot, r(".hero h1")), slotVsLead: ov(slot, r(".hero .lead")), slotVsConcerns: ov(slot, r(".concerns")) };
});
console.log("390 collision:", JSON.stringify(hit));
await B.close();
