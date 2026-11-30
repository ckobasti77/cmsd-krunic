/* 8 i18n screenshots for the final report -> .hermes/i18n/*.png
 * Usage: node tools/i18n-screens.mjs [BASE]
 * Locale is applied the app's real way (localStorage cmsd:lang, read by
 * UIProvider) — the site has no ?openBooking/?lang query params (grep-verified),
 * so booking_ru = RU home + click the «Записаться» CTA + 1500ms.
 */
import { chromium } from "playwright-core";
import { mkdirSync } from "fs";
const BASE = process.argv[2] || "http://localhost:3155";
const OUT = ".hermes/i18n";
mkdirSync(OUT, { recursive: true });
const SHOTS = [
  ["home_sr", "/", "sr", false], ["home_ru", "/", "ru", false], ["mohs_ru", "/mohs-hirurgija", "ru", false],
  ["home_de", "/", "de", false], ["mohs_de", "/mohs-hirurgija", "de", false],
  ["home_en", "/", "en", false], ["mohs_en", "/mohs-hirurgija", "en", false],
  ["booking_ru", "/", "ru", true],
];
const B = await chromium.launch({ executablePath: "/opt/playwright/chromium-1255/chrome-linux64/chrome" });
for (const [name, route, lang, book] of SHOTS) {
  const ctx = await B.newContext({ viewport: { width: 1440, height: 900 } });
  if (lang !== "sr") await ctx.addInitScript((l) => { try { localStorage.setItem("cmsd:lang", l); } catch {} }, lang);
  const p = await ctx.newPage();
  await p.goto(BASE + route, { waitUntil: "networkidle" });
  await p.waitForTimeout(lang === "sr" ? 2500 : 2800); // hydration + LangView + intro anims
  if (book) {
    await p.getByRole("button", { name: "Записаться" }).first().click();
    await p.waitForTimeout(1500);
  }
  const got = await p.evaluate(() => document.documentElement.lang);
  if (got !== lang) console.log(`WARN ${name}: html lang=${got}, expected ${lang}`);
  await p.screenshot({ path: `${OUT}/${name}.png` });
  console.log(name + ".png ok");
  await p.close(); await ctx.close();
}
await B.close();
console.log("done:", SHOTS.length, "shots");
