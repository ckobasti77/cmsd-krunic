/* 4-locale verification walkthrough — plan V1/V3 + B6 gate.
 * Usage: node tools/i18n-verify.mjs [BASE]   (dev server; watches console for [i18n] missing key)
 * Per locale (SR baseline context + click switcher for en/ru/de):
 *   - walk /, /mohs-hirurgija, reload (persistence), open the booking sheet;
 *   - assert html lang + zero missing-key console warns;
 *   - assert the curated MUST manifest (leaves copied verbatim from
 *     lib/copy/{sr,en,ru,de}.ts and lib/data.ts REVIEWS — reviews are never
 *     translated, so author names must appear in ALL locales);
 *   - assert FORBID: Serbian-only chrome gone from en/ru/de, the deleted B5
 *     "Više sadržaja na engleskom" notice gone from every locale, and
 *     reviews.srNote never rendered in SR.
 *   - RU only: booking E2E to the confirmation screen (Cyrillic name).
 * Matching note: GSAP SplitText re-splits .h/h1 text into lines, so MUST checks
 * run against raw innerText, a whitespace-collapsed copy, AND a whitespace-
 * stripped copy (line-wrapped headings still match). FORBID uses raw+collapsed
 * (stricter, avoids cross-line false positives).
 */
import { chromium } from "playwright-core";

const BASE = process.argv[2] || "http://localhost:3155";
const CHROME = "/opt/playwright/chromium-1255/chrome-linux64/chrome";

// MUST — 13 leaves per locale: nav item, hero h1a, hero c[0][0], hero.first,
// a Mohs step title, a price row name + its 9.000 RSD, a FAQ question, a team
// name/role, the booking word, a legal word, reviews.srNote (non-SR), the
// verbatim Serbian review author Ljubica Pavlović (the plan's 'Marko J.' does
// not exist in lib/data.ts REVIEWS).
const MUST = {
  sr: [
    "Cenovnik", "Dođite sa brigom.", "Primetio/la sam promenu na koži",
    "Prvi slobodan termin", "Mikroskop", "Pregled i dermoskopija", "9.000 RSD",
    "Da li radite subotom?", "Prof. dr Aleksandar Krunić", "Zakaži termin",
    "Privatnost podataka", "Kako do nas", "Ljubica Pavlović",
  ],
  en: [
    "Prices", "Come with a concern.", "I noticed a change on my skin",
    "First available slot", "Preparation", "Examination and dermoscopy", "9.000 RSD",
    "Do you work on Saturdays?", "Prof. dr Aleksandar Krunić", "Book now", "Privacy",
    "Reviews are in Serbian", "Ljubica Pavlović",
  ],
  ru: [
    "Прайс-лист", "Приходите с тревогой.", "Заметили изменение на коже",
    "Ближайшее свободное время", "Подготовка", "Осмотр и дерматоскопия", "9.000 RSD",
    "Работаете ли вы по субботам?", "Prof. dr Aleksandar Krunić", "Записаться",
    "Конфиденциальность данных", "Отзывы приведены на сербском языке", "Ljubica Pavlović",
  ],
  de: [
    "Preisliste", "Kommen Sie mit einer Sorge.", "Ich habe eine Hautveränderung bemerkt",
    "Erster freier Termin", "Vorbereitung", "Untersuchung und Dermatoskopie", "9.000 RSD",
    "Haben Sie samstags geöffnet?", "Prof. dr Aleksandar Krunić", "Termin buchen", "Datenschutz",
    "Bewertungen sind auf Serbisch", "Ljubica Pavlović",
  ],
};
// FORBID — 'Cenovnik'/'Zakaži termin'/'Dođite sa brigom'/'Zdrava koža' are
// Serbian-only chrome (nav/hero/CTA) that must not survive in translated
// locales; none of these occur inside the 10 verbatim REVIEWS quotes, and the
// switcher's 'SR' button text is not matched. The B5 hero notice is forbidden
// in every locale; srNote is forbidden in SR (renders only when lang !== sr).
const FORBID = {
  sr: ["Više sadržaja na engleskom", "Recenzije su na srpskom"],
  en: ["Cenovnik", "Zakaži termin", "Dođite sa brigom", "Zdrava koža", "Više sadržaja na engleskom"],
  ru: ["Cenovnik", "Zakaži termin", "Dođite sa brigom", "Zdrava koža", "Više sadržaja na engleskom"],
  de: ["Cenovnik", "Zakaži termin", "Dođite sa brigom", "Zdrava koža", "Više sadržaja na engleskom"],
};
const BOOK_BTN = { sr: "Zakaži termin", en: "Book now", ru: "Записаться", de: "Termin buchen" };
const RU_ASSERTS = {
  step0: "На что вы хотите записаться?", next: "Далее", confirm: "Подтвердить запись",
  done: "Вы записаны", seeYou: "До встречи", proto: "Прототип:",
  sheetAria: "Запись на приём", svc: "Осмотр и дерматоскопия", name: "Марко Марковић",
};

// Matching is case-insensitive: .mono labels carry CSS text-transform:uppercase
// and innerText reflects the *rendered* case (e.g. "PRVI SLOBODAN TERMIN").
const collapse = (s) => s.replace(/\s+/g, " ").toLowerCase();
const strip = (s) => s.replace(/\s+/g, "").toLowerCase();
const has = (t, c, st, s) => { s = s.toLowerCase(); return t.includes(s) || c.includes(collapse(s)) || (s.length > 6 && st.includes(strip(s))); };
const forbids = (t, c, s) => { s = s.toLowerCase(); return t.includes(s) || c.includes(collapse(s)); };

const B = await chromium.launch({ executablePath: CHROME });
let fail = 0, ruE2eFail = 0;
for (const lang of ["sr", "en", "ru", "de"]) {
  const ctx = await B.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const missing = [];
  p.on("console", (m) => { if (m.text().includes("[i18n] missing key")) missing.push(m.text()); });

  await p.goto(BASE + "/", { waitUntil: "networkidle" });
  await p.waitForTimeout(2300); // hydration + useDays rAF
  if (lang !== "sr") {
    await p.locator(".lang").getByRole("button", { name: lang.toUpperCase(), exact: true }).first().click();
    await p.waitForTimeout(1600); // LangView remount + intro
  }
  const htmlLang = await p.evaluate(() => document.documentElement.lang);
  let text = await p.evaluate(() => document.body.innerText);
  await p.goto(BASE + "/mohs-hirurgija", { waitUntil: "networkidle" });
  await p.waitForTimeout(1800);
  text += "\n" + await p.evaluate(() => document.body.innerText);
  await p.goto(BASE + "/", { waitUntil: "networkidle" }); // persistence: localStorage, no re-click
  await p.waitForTimeout(1800);
  const persisted = await p.evaluate(() => document.documentElement.lang);
  await p.getByRole("button", { name: BOOK_BTN[lang] }).first().click();
  await p.waitForTimeout(900);
  text += "\n" + await p.evaluate(() => document.body.innerText);

  const t = text.toLowerCase(), c = collapse(text), st = strip(text);
  const miss = MUST[lang].filter((s) => !has(t, c, st, s));
  const hit = MUST[lang].length - miss.length;
  const bad = FORBID[lang].filter((s) => forbids(t, c, s));
  const ok = htmlLang === lang && persisted === lang && missing.length === 0 && miss.length === 0 && bad.length === 0;
  fail += ok ? 0 : 1;
  console.log(`${lang} ${ok ? "PASS" : "FAIL"}  html-lang=${htmlLang} persisted=${persisted} missing-keys=${missing.length} samples=${hit}/${MUST[lang].length}${bad.length ? "" : " forbidden-clean"}`);
  miss.forEach((s) => console.log(`   MISSING  «${s}»`));
  bad.forEach((s) => console.log(`   FORBIDDEN-PRESENT  «${s}»`));
  missing.slice(0, 4).forEach((s) => console.log("   " + s));

  // RU booking E2E (plan V3): sheet still open from the walkthrough above.
  if (lang === "ru") {
    const sheet = p.locator(".sheet");
    let nAssert = 0;
    const ea = (name, cond, extra = "") => { nAssert++; console.log(`   RU-E2E ${cond ? "PASS" : "FAIL"} | ${name}${extra ? " | " + extra : ""}`); if (!cond) ruE2eFail++; };
    ea("dialog role+aria-modal", (await sheet.getAttribute("role")) === "dialog" && (await sheet.getAttribute("aria-modal")) === "true");
    ea("aria-label = «Запись на приём»", (await sheet.getAttribute("aria-label")) === RU_ASSERTS.sheetAria);
    ea("focus inside dialog", await p.evaluate(() => !!(document.activeElement && document.activeElement.closest(".sheet"))));
    ea("step0 heading RU", (await sheet.locator("h3").innerText()).includes(RU_ASSERTS.step0));
    let dayStripCyr = false, nextLabelSeen = false;
    const checkDy = async () => {
      if (dayStripCyr) return;
      const dy = sheet.locator(".dy").first();
      if (await dy.count()) dayStripCyr = /^[А-Яа-я]/.test((await dy.locator("small").innerText()).trim());
    };
    for (let i = 0; i < 6 && !(await sheet.locator("#bk-n").count()); i++) {
      const opt = sheet.locator("button.opt").first();
      if (await opt.count()) await opt.click({ timeout: 5000 }).catch(() => {});
      const nx = () => sheet.locator("button.btn-a:not([disabled])");
      if (await nx().count()) {
        if ((await nx().first().innerText()).includes(RU_ASSERTS.next)) nextLabelSeen = true;
        await nx().first().click({ timeout: 4000 }).catch(() => {});
        await checkDy(); // day strip renders right after entering the date step
      }
      const sl = sheet.locator(".slt:not([disabled])").first();
      if (await sl.count()) await sl.click({ timeout: 4000 }).catch(() => {});
      if (await nx().count()) {
        if ((await nx().first().innerText()).includes(RU_ASSERTS.next)) nextLabelSeen = true;
        await nx().first().click({ timeout: 4000 }).catch(() => {});
      }
      await p.waitForTimeout(450);
    }
    ea("forward button label «Далее» seen during the walk", nextLabelSeen);
    ea("day strip localized Cyrillic (.dy small)", dayStripCyr);
    ea("reached data step (#bk-n)", (await sheet.locator("#bk-n").count()) === 1);
    await sheet.locator("#bk-n").fill(RU_ASSERTS.name);
    await sheet.locator("#bk-p").fill("0641234567"); // phone required by the real flow's validation
    ea("Cyrillic name typed", (await sheet.locator("#bk-n").inputValue()) === RU_ASSERTS.name);
    const confirmBtn = sheet.locator("button.btn-a");
    ea("submit button label «Подтвердить запись»", (await confirmBtn.innerText()).includes(RU_ASSERTS.confirm));
    await confirmBtn.click();
    await p.waitForTimeout(900);
    const doneTxt = collapse(await sheet.innerText().catch(() => "")); // collapse() lowercases
    const dn = (s) => doneTxt.includes(s.toLowerCase());
    ea("confirmation: done label «Вы записаны»", dn(RU_ASSERTS.done));
    ea("confirmation: «До встречи …» + «Прототип:» disclosure", dn(RU_ASSERTS.seeYou) && dn(RU_ASSERTS.proto));
    ea("ticket: Cyrillic date + RU service name + code", /[А-Яа-я]{4}[,]? \d{1,2} /.test(doneTxt) && dn(RU_ASSERTS.svc) && /#a-\d+/.test(doneTxt), "date=" + /[А-Яа-я]{4}[,]? \d{1,2} /.test(doneTxt) + " svc=" + dn(RU_ASSERTS.svc) + " code=" + /#a-\d+/.test(doneTxt)); // #A-#### is mono/uppercased -> lowercase the needle
    console.log(`   RU-E2E ${nAssert} assertions, ${ruE2eFail} failed`);
  }
  await p.close(); await ctx.close();
}
fail += ruE2eFail > 0 ? 1 : 0;
console.log(fail ? `${fail} LOCALE(S) FAILED` : "ALL GREEN");
process.exit(fail ? 1 : 0);
