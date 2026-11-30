/* Full verification of the 3 task groups against production server. Usage: node tools/verify-prototype.mjs [BASE] */
import { chromium } from "playwright-core";
const BASE = process.argv[2] || "http://localhost:3155";
let pass = 0, fail = 0;
const ok = (name, cond, extra = "") => { console.log((cond ? "PASS" : "FAIL") + " | " + name + (extra ? " | " + extra : "")); if (cond) pass++; else fail++; };

const B = await chromium.launch({ executablePath: "/opt/playwright/chromium-1255/chrome-linux64/chrome" });

// --- console hygiene + screenshots, desktop ---
const ctx = await B.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
const problems = [];
p.on("console", (m) => { if (/Element not found|uncaught|error/i.test(m.text()) && !/favicon/i.test(m.text())) problems.push(m.text().slice(0, 140)); });
p.on("pageerror", (e) => problems.push("PAGEERROR " + e.message.slice(0, 140)));

for (const url of ["/", "/mohs-hirurgija"]) {
  await p.goto(BASE + url, { waitUntil: "networkidle" });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await p.waitForTimeout(1500);
}
ok("zero console problems on both routes", problems.length === 0, JSON.stringify(problems.slice(0, 5)));

// --- mohs hero geometry @1440 ---
await p.goto(BASE + "/mohs-hirurgija", { waitUntil: "networkidle" });
await p.waitForTimeout(1200);
const geo = await p.evaluate(() => {
  const g = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return { t: Math.round(r.top), b: Math.round(r.bottom), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) }; };
  const rows = {}; [...document.querySelectorAll(".mh-intro .chip")].forEach((c) => { const t = Math.round(c.getBoundingClientRect().top); (rows[t] = rows[t] || []).push(Math.round(c.getBoundingClientRect().right)); });
  return { rings: g(".mh-hero .rings-wrap"), gap: g(".mh-intro").t - g(".mh-hero h1").b, chipRows: rows, col: g(".mh-intro > div"), btnRow: g(".mh-intro > div > div:nth-child(2)"), vw: innerWidth };
});
ok("rings fully inside viewport at 1440", geo.rings.r <= geo.vw, JSON.stringify(geo.rings));
ok("h1->intro gap <= 24px (was 48)", geo.gap <= 24, "gap=" + geo.gap);
const chipRowCounts = Object.values(geo.chipRows).map((r) => r.length).sort().join("+");
ok("pills wrap 2+2 (no orphan)", chipRowCounts === "2+2", chipRowCounts);
ok("pill rows share container width with CTAs", geo.btnRow.w === geo.col.w, `col=${geo.col.w} btn=${geo.btnRow.w}`);
await p.screenshot({ path: ".hermes/shots/mohs-hero-1440-AFTER.png" });

// --- booking sheet: open, walk to confirmation ---
await p.goto(BASE + "/", { waitUntil: "networkidle" });
await p.getByRole("button", { name: /Zakaži termin/i }).first().click();
await p.waitForTimeout(700);
const sheet = p.locator(".sheet");
const dalje = async () => { try { await sheet.locator("button.btn-a:not([disabled])").click({ timeout: 3000 }); } catch {} await p.waitForTimeout(400); };
const clickIf = async (sel) => { const l = sheet.locator(sel).first(); if (await l.count()) await l.click({ timeout: 5000 }).catch(() => {}); await p.waitForTimeout(300); };
for (let i = 0; i < 6 && !(await sheet.locator("#bk-n").count()); i++) {
  await clickIf("button.opt"); await dalje();
  await clickIf(".dy"); await clickIf(".slt:not([disabled])"); await dalje();
}
await sheet.locator("#bk-n").fill("Marko Marković");
await sheet.locator("#bk-p").fill("0641234567");
await dalje(); await p.waitForTimeout(900);
const confTxt = await sheet.innerText().catch(() => "");
ok("confirmation contains prototype disclosure", /prototip/i.test(confTxt) && /nije/i.test(confTxt), confTxt.match(/.{0,90}[Pp]rototip.{0,90}/)?.[0] || "NOT FOUND");

// --- reviews google link ---
await p.goto(BASE + "/", { waitUntil: "networkidle" });
const glink = p.locator("a:has-text('Pogledaj sve recenzije na Google-u')");
ok("Google reviews link present & visible", await glink.count() === 1 && await glink.first().isVisible());
ok("Google link href = # (constant)", (await glink.first().getAttribute("href")) === "#");

// --- metadata / jsonld / robots / sitemap ---
const html = await (await fetch(BASE + "/")).text();
ok("og:title present", /property="og:title"/.test(html));
ok("og:image present & points to existing /img file", /property="og:image" content="[^"]*\/img\/hero_microscope\.jpg"/.test(html) && (await fetch(BASE + "/img/hero_microscope.jpg")).status === 200);
const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
let parsed = null; try { parsed = JSON.parse(ld[1]); } catch {}
ok("JSON-LD parses & is MedicalClinic", !!parsed && parsed["@type"] === "MedicalClinic" && parsed.name === "CMSD Krunić");
ok("JSON-LD address/hours/telephone", parsed?.address?.streetAddress === "Požarevačka 32" && parsed.openingHours.includes("Mo-Fr 10:00-20:00") && /^\+381\d+$/.test(parsed.telephone));
ok("no aggregateRating in JSON-LD", !("aggregateRating" in (parsed || {})));
const robots = await fetch(BASE + "/robots.txt"); const robotsTxt = await robots.text();
ok("robots.txt 200 + sitemap ref", robots.status === 200 && /sitemap\.xml/.test(robotsTxt));
const sm = await fetch(BASE + "/sitemap.xml"); const smTxt = await sm.text();
ok("sitemap.xml 200 + all 3 routes", sm.status === 200 && smTxt.includes("/mohs-hirurgija") && smTxt.includes("/privatnost") && smTxt.includes("www.cmsd.rs"));

// --- privacy: page renders, footer + form links ---
const pv = await p.goto(BASE + "/privatnost", { waitUntil: "networkidle" });
ok("/privatnost 200 + heading", pv.status() === 200 && (await p.locator("h1").innerText()).includes("Privatnost"));
await p.goto(BASE + "/", { waitUntil: "networkidle" });
const foot = p.locator("footer a[href='/privatnost'], .footer a[href='/privatnost']");
ok("footer link to /privatnost", await foot.count() >= 1, "count=" + await foot.count());
await p.goto(BASE + "/", { waitUntil: "networkidle" });
await p.getByRole("button", { name: /Zakaži termin/i }).first().click();
await p.waitForTimeout(600);
for (let i = 0; i < 6 && (await p.locator(".sheet #bk-n").count()) === 0; i++) {
  const o = p.locator(".sheet button.opt").first(); if (await o.count()) await o.click({ timeout: 4000 }).catch(() => {});
  const a = p.locator(".sheet button.btn-a"); if (await a.count() && await a.isEnabled().catch(() => false)) await a.click({ timeout: 4000 }).catch(() => {});
  const d = p.locator(".sheet .dy").first(); if (await d.count()) await d.click({ timeout: 4000 }).catch(() => {});
  const s = p.locator(".sheet .slt:not([disabled])").first(); if (await s.count()) await s.click({ timeout: 4000 }).catch(() => {});
  const a2 = p.locator(".sheet button.btn-a"); if (await a2.count() && await a2.isEnabled().catch(() => false)) await a2.click({ timeout: 4000 }).catch(() => {});
  await p.waitForTimeout(400);
}
const consent = await p.locator(".sheet a[href='/privatnost']").count();
ok("consent line under submit links /privatnost", consent >= 1, "count=" + consent);

// --- header translucency alpha ---
await p.goto(BASE + "/", { waitUntil: "networkidle" });
const alpha = await p.evaluate(() => getComputedStyle(document.querySelector(".hdr")).backgroundColor);
ok("header alpha 0.92", alpha.includes("0.92"), alpha);
await p.locator("#cene").scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
await p.screenshot({ path: ".hermes/shots/header-prices-AFTER.png" });

// --- home hero @390 ---
const m = await (await B.newContext({ viewport: { width: 390, height: 844 } })).newPage();
await m.goto(BASE + "/", { waitUntil: "networkidle" });
await m.waitForTimeout(1000);
await m.screenshot({ path: ".hermes/shots/home-hero-390-AFTER.png" });
const collide = await m.evaluate(() => {
  const r = (s) => document.querySelector(s)?.getBoundingClientRect();
  const ov = (a, b) => a && b && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
  return { slotH1: ov(r(".slot"), r(".hero h1")), slotLead: ov(r(".slot"), r(".hero .lead")), slotConcerns: ov(r(".slot"), r(".concerns")) };
});
ok("390px: no slot-card collision", !collide.slotH1 && !collide.slotLead && !collide.slotConcerns, JSON.stringify(collide));

await B.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
