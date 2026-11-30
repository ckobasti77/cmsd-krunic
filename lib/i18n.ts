import type { Lang } from "@/app/components/UIProvider";
const D = {
  sr: {
    nav: ["Zdrava koža", "Lepa koža", "Mohs hirurgija", "Cenovnik", "Tim", "Kontakt"],
    book: "Zakaži termin", big: "Veća slova",
    h1a: "Dođite sa brigom.", h1b: "Idite sa odgovorom.",
    lead: "Pregled, dermoskopija i Mohs hirurgija kod tima koji vodi Prof. dr Aleksandar Krunić, sertifikovani Mohs hirurg Američkog odbora za dermatologiju.",
    c: [["Primetio/la sam promenu na koži", "Test za 1 minut, pa pregled sa dermoskopijom"], ["Imam dijagnozu raka kože", "Mohs hirurgija: tumor se uklanja sloj po sloj"], ["Želim svežiju, lepšu kožu", "Botoks, fileri, mezoterapija, hemijski piling"], ["Potreban mi je diskretan pregled", "Polno prenosive bolesti, i pod pseudonimom"]],
    first: "Prvi slobodan termin", reserve: "Rezerviši",
  },
  en: {
    nav: ["Healthy skin", "Aesthetics", "Mohs surgery", "Prices", "Team", "Contact"],
    book: "Book now", big: "Larger text",
    h1a: "Come with a concern.", h1b: "Leave with an answer.",
    lead: "Skin checks, dermoscopy and Mohs surgery with the team led by Prof. Aleksandar Krunić, MD, PhD, a Mohs surgeon certified by the American Board of Dermatology.",
    c: [["I noticed a change on my skin", "1-minute check, then an exam with dermoscopy"], ["I have a skin cancer diagnosis", "Mohs surgery: the tumour is removed layer by layer"], ["I want fresher, healthier skin", "Botox, fillers, mesotherapy, chemical peels"], ["I need a discreet exam", "STIs, also under a pseudonym"]],
    first: "First available slot", reserve: "Reserve",
  },
};
// Temporary: Lang widened to 4 values ahead of A3 (lib/locale.ts needs the full
// Record<Lang,…>); the switcher can still only produce "sr"/"en" until A3 rewires
// this module to dictFor().
export const t = (l: Lang) => D[l as "sr" | "en"];
