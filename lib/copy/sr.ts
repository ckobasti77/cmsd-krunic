// Source of truth for every user-facing string. SR is the reference locale;
// en/ru/de deep-merge over this in lib/copy/index.ts (dev-time missing-key warn).
// Arrays keep UI order; zipping with lib/data.ts metadata is by stable key or index.
export const sr = {
  nav: ["Zdrava koža", "Lepa koža", "Mohs hirurgija", "Cenovnik", "Tim", "Kontakt"],
  hero: {
    h1a: "Dođite sa brigom.", h1b: "Idite sa odgovorom.",
    lead: "Pregled, dermoskopija i Mohs hirurgija kod tima koji vodi Prof. dr Aleksandar Krunić, sertifikovani Mohs hirurg Američkog odbora za dermatologiju.",
    c: [
      ["Primetio/la sam promenu na koži", "Test za 1 minut, pa pregled sa dermoskopijom"],
      ["Imam dijagnozu raka kože", "Mohs hirurgija: tumor se uklanja sloj po sloj"],
      ["Želim svežiju, lepšu kožu", "Botoks, fileri, mezoterapija, hemijski piling"],
      ["Potreban mi je diskretan pregled", "Polno prenosive bolesti, i pod pseudonimom"],
    ],
    first: "Prvi slobodan termin", reserve: "Rezerviši",
    seal: "Mikrografska (Mohs) hirurgija",
    slotService: "Pregled i dermoskopija ·", // price appended via fmtPrice
    skeletonSlot: "Ponedeljak, 00. nov · 00:00",
    ariaIntro: "Uvod",
  },
  common: {
    book: "Zakaži termin", bookShort: "Zakaži", big: "Veća slova",
    hours: "Pon–pet 10–20 · Sub 10–14",
    hoursUtil: { weekdays: "Pon–pet", wh1: "10–20", sat: "Sub", wh2: "10–14" }, // Header ribbon strip fragments
    naUpit: "na upit", od: "od ", do: "–", cenaOd: "cena od",
    call: "Pozovi", back: "Nazad", nextStep: "Dalje",
    layerIx: (i: number, n: number) => `Sloj ${i} / ${n}`,
    mapAria: "Mapa: CMSD, Požarevačka 32, Vračar",
    resultsSuffix: "rez.", clearSearch: "Obriši pretragu",
    noResults: (q: string, phone: string) => `Nema rezultata za „${q}”. Pišite nam na Viber ili pozovite ${phone}.`,
    close: "Zatvori",
  },
  toasts: { bigOn: "Veća slova su uključena.", bigOff: "Veća slova su isključena." },
  // band, zdrava, abcde, mohs, beauty, prices, services, team, reviews, knowledge,
  // contact, booking, mohsPage, legal, alt — added with their extraction group
  // commits (A5–A11), each lifted byte-for-byte from the live UI at wiring time.
};
export type Sr = typeof sr;
export default sr;
