import type { Sr } from "./sr";

// PARTIAL placeholder (Phase A). Phase B1 completes this to `const en: Sr` with
// `satisfies Sr` completeness checking. Keys present here are the real EN
// strings from the pre-i18n lib/i18n.ts D.en block.
const en = {
  nav: ["Healthy skin", "Aesthetics", "Mohs surgery", "Prices", "Team", "Contact"],
  hero: {
    h1a: "Come with a concern.", h1b: "Leave with an answer.",
    lead: "Skin checks, dermoscopy and Mohs surgery with the team led by Prof. Aleksandar Krunić, MD, PhD, a Mohs surgeon certified by the American Board of Dermatology.",
    c: [
      ["I noticed a change on my skin", "1-minute check, then an exam with dermoscopy"],
      ["I have a skin cancer diagnosis", "Mohs surgery: the tumour is removed layer by layer"],
      ["I want fresher, healthier skin", "Botox, fillers, mesotherapy, chemical peels"],
      ["I need a discreet exam", "STIs, also under a pseudonym"],
    ],
    first: "First available slot", reserve: "Reserve",
  },
  common: { book: "Book now", big: "Larger text" },
} as Partial<Sr>;
export default en;
