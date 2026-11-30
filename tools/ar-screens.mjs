/* RTL report screenshots -> .hermes/rtl/*.png. Usage: node tools/ar-screens.mjs [BASE] */
import { chromium } from "playwright-core";
import { mkdirSync } from "fs";
const BASE = process.argv[2] || "http://localhost:3166";
const OUT = ".hermes/rtl"; mkdirSync(OUT, { recursive: true });
const BOOK = { ar: "احجز موعدك", sr: "Zakaži termin" };
const B = await chromium.launch({ executablePath: "/opt/playwright/chromium-1255/chrome-linux64/chrome" });
for (const lang of ["ar", "sr"]) {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const ctx = await B.newContext({ viewport: { width: w, height: h } });
    if (lang !== "sr") await ctx.addInitScript((l) => localStorage.setItem("cmsd:lang", l), lang);
    const p = await ctx.newPage();
    await p.goto(BASE + "/", { waitUntil: "networkidle" }); await p.waitForTimeout(2800);
    await p.screenshot({ path: `${OUT}/home_${lang}_${w}.png` });
    const pr = await p.$("#cene"); if (pr) await pr.screenshot({ path: `${OUT}/prices_${lang}_${w}.png` });
    await p.goto(BASE + "/mohs-hirurgija", { waitUntil: "networkidle" }); await p.waitForTimeout(2200);
    await p.screenshot({ path: `${OUT}/mohs_${lang}_${w}.png` });
    if (lang === "ar") {
      await p.goto(BASE + "/", { waitUntil: "networkidle" }); await p.waitForTimeout(2200);
      await p.getByRole("button", { name: BOOK[lang] }).first().click(); await p.waitForTimeout(1500);
      await p.screenshot({ path: `${OUT}/booking_${lang}_${w}.png` });
    }
    await p.close(); await ctx.close();
  }
}
await B.close(); console.log("done");
