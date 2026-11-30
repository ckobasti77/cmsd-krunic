import type { Sr } from "./sr";

/* GLOSSARY (standardized DE terminology — keep identical everywhere):
 *  Mohs hirurgija                → Mohs-Chirurgie; Vollform: mikrographische Mohs-Chirurgie
 *  dermoskopija / dermoskop      → Dermatoskopie / Dermatoskop
 *  pregled                       → Untersuchung
 *  Specijalistički pregled       → Fachärztliche dermatovenerologische Untersuchung
 *  pregled profesora             → Untersuchung beim Professor
 *  bazocelularni karcinom        → Basalzellkarzinom (Basaliom)
 *  planocelularni karcinom       → Plattenepithelkarzinom
 *  mladež                        → Muttermal
 *  ivice čiste (margins)         → die Ränder sind frei; Vollform: der Saumrand ist tumorfrei (Ränder frei)
 *  sloj                          → Schicht;  kvadrant → Quadrant;  uzorak → Probe
 *  zatvaranje rane               → Wundverschluss;  flap → Lappenplastik;  graft → Hauttransplantat
 *  dermatovenerolog              → Dermatovenerologe
 *  cenovnik                      → Preisliste
 *  Zakaži / Rezerviši / Potvrdi  → Termin buchen / Buchen / Termin bestätigen
 *  Veća slova                    → Größere Schrift
 *  na upit / od                  → auf Anfrage / ab
 *  Lekar names/titles            → kept in Latin script (plan decision 10)
 *  Numbers: prices keep the 9.000 RSD format in every locale (ICU is used for dates only).
 * Sie-Form throughout; German clinic-site medical register, deliberately not literal.
 * Every medical-claim/process leaf carries TODO(lektura) for native medical review.
 */

const de: Sr = {
  nav: ["Gesunde Haut", "Schöne Haut", "Mohs-Chirurgie", "Preisliste", "Team", "Kontakt"],
  hero: {
    h1a: "Kommen Sie mit einer Sorge.",
    h1b: "Gehen Sie mit einer Antwort.",
    // TODO(lektura)
    lead: "Untersuchung, Dermatoskopie und Mohs-Chirurgie im Team von Prof. dr Aleksandar Krunić, zertifizierter Mohs-Chirurg des American Board of Dermatology.",
    c: [
      ["Ich habe eine Hautveränderung bemerkt", "Test in 1 Minute, danach Untersuchung mit Dermatoskopie"],
      // TODO(lektura)
      ["Ich habe eine Hautkrebs-Diagnose", "Mohs-Chirurgie: Der Tumor wird Schicht für Schicht entfernt"],
      ["Ich möchte frischere, schönere Haut", "Botox, Filler, Mesotherapie, chemisches Peeling"],
      ["Ich brauche eine diskrete Untersuchung", "Geschlechtskrankheiten — auch unter Pseudonym"],
    ],
    first: "Erster freier Termin",
    reserve: "Buchen",
    seal: "Mikrographische (Mohs-)Chirurgie",
    slotService: "Untersuchung und Dermatoskopie ·", // price appended via fmtPrice
    skeletonSlot: "Montag, 00. Nov · 00:00",
    ariaIntro: "Einführung",
    enNote: "More English content coming soon · Demnächst weitere Inhalte auf Deutsch", // removed together with its JSX in B5
  },
  header: {
    ribbonB: "Prototyp der neuen Website",
    ribbonRest: "Enigma IT · Die Terminbuchung ist hier nur Demo und sendet keine Daten",
    ribbonCloseAria: "Hinweis schließen",
    homeAria: "CMSD Startseite",
    menuAria: "Hauptmenü",
    openMenuAria: "Menü öffnen",
    drawerAria: "Menü",
    closeMenuAria: "Menü schließen",
  },
  common: {
    book: "Termin buchen", bookShort: "Buchen", big: "Größere Schrift", mid: " · ", ellipsis: "…", brand: "CMSD",
    hours: "Mo–Fr 10–20 · Sa 10–14",
    hoursUtil: { weekdays: "Mo–Fr", wh1: "10–20", sat: "Sa", wh2: "10–14" }, // Header ribbon strip fragments
    naUpit: "auf Anfrage", od: "ab ", do: "–", cenaOd: "Preis ab",
    call: "Anrufen", back: "Zurück", nextStep: "Weiter",
    layerIx: (i: number, n: number) => `Schicht ${i} / ${n}`,
    mapAria: "Karte: CMSD, Požarevačka 32, Vračar",
    mapPin: "CMSD, Požarevačka 32",
    resultsSuffix: "Treffer", clearSearch: "Suche löschen",
    noResults: (q: string, phone: string) => `Keine Treffer für „${q}“. Schreiben Sie uns auf Viber oder rufen Sie ${phone} an.`,
    close: "Schließen",
  },
  toasts: {
    bigOn: "Größere Schrift ist aktiviert.",
    bigOff: "Größere Schrift ist deaktiviert.",
    reminder: "Die Erinnerung an die jährliche Kontrolle ist aktiviert (Prototyp).",
    igVideo: "Auf der echten Website läuft hier ein Video von Instagram.",
    article: "Der Artikel öffnet sich auf einer eigenen Blogseite.",
  },
  band: {
    aria: "Zertifikate und Fakten",
    // TODO(lektura)
    items: [
      ["American Board of Dermatology", "Mohs-Chirurgie"],
      ["ICDP", "Dermatopathologie"],
      ["Northwestern University", "Chicago"],
      ["American College", "of Mohs Surgery"],
      ["3.804+", "Patienten seit 2024."],
      ["7", "Versicherungsgesellschaften"],
    ],
  },
  reviews: {
    h2a: "Was unsere",
    h2em: "Patienten sagen.",
    sum: "Ausgewählte Google-Bewertungen mit fünf Sternen, aus derselben Auswahl, die das Zentrum auf seiner Website zeigt. Halten Sie die Maus über das Band, um in Ruhe zu lesen.",
    starsAria: "5 von 5 Sternen",
    google: "Google-Bewertung",
    playAria: "Bewertungen abspielen",
    pauseAria: "Bewertungen pausieren",
    play: "Abspielen",
    pause: "Pause",
    allLink: "Alle Bewertungen auf Google ansehen",
    srNote: "Bewertungen sind auf Serbisch",
  },
  contact: {
    h2a: "Vračar,",
    h2em: "Požarevačka 32.",
    lead: "Am schnellsten buchen Sie Ihren Termin online. Wenn Sie lieber sprechen, rufen Sie an oder schreiben Sie uns auf Viber, WhatsApp oder Telegram.",
    emailNote: "Für Befunde, Fragen und Kooperationen",
    parkB: "Parkzonen und öffentliche Parkhäuser in der Umgebung",
    parkS: "Im Zentrum: Wartezimmer, Erfrischungen und Wi-Fi für Begleitpersonen",
    payB: "Bargeld, Visa, Mastercard, DinaCard, Überweisung",
    payS: "Aus dem Ausland in EUR oder USD, mit Rechnungsnummer",
    bViber: "Viber",
    bWhatsapp: "WhatsApp",
    bTelegram: "Telegram",
    bookOnline: "Online buchen",
    insHeading: "Policen der privaten Zusatzversicherung",
    howTo: "So finden Sie uns",
    giant: "Schicht für Schicht.",
    footCopy: (name: string) => `© 2026 ${name}, Belgrad`,
    footProto: "Designprototyp: Enigma IT",
    footPrivacy: "Datenschutz",
    toastApp: (app: string) => `Auf der echten Website öffnet sich ein ${app}-Gespräch mit dem Zentrum.`,
  },
  mohsPage: {
    // TODO(lektura)
    altEye: "Prof. dr Krunić während einer Mohs-Chirurgie",
    h1Aria: "Schicht für Schicht.",
    h1a: "Schicht",
    h1b: " für ",
    h1em: "Schicht.",
    // TODO(lektura)
    lead: "Die mikrographische Mohs-Chirurgie entfernt Hautkrebs in dünnen Schichten. Jede Schicht wird sofort im Zentrum mikroskopisch untersucht, und entfernt wird nur dort weiter, wo es nötig ist. Gesunde Haut bleibt erhalten, die Narbe wird so klein wie möglich.",
    // TODO(lektura)
    pills: ["Ein einziger Besuch", "Lokalanästhesie", "Analyse am selben Tag", "Chirurg und Pathologe in einer Person"],
    btnBook: "Konsultation buchen",
    btnSend: "Biopsiebefund senden",
    timelineAria: "Zeitstrahl: Ihr Tag im Zentrum — mit den Pfeilen scrollen",
    danA: "Ihr Tag",
    danEm: "im Zentrum.",
    danIntro: "Von der Ankunft bis zum Wundverschluss, meist an einem einzigen Tag. Scrollen Sie durch die Schritte.",
    gsA: "Goldstandard",
    gsEm: "für Hautkrebs.",
    // TODO(lektura)
    gsLead: "Die mikrographische Mohs-Chirurgie ist heute Standard in der Behandlung bestimmter Hautkrebsarten: hohe Heilungsrate bei minimalen kosmetischen Folgen.",
    // TODO(lektura) — alle vier Bildunterschriften (Heilungsraten-/Ausbildungsangaben)
    gsCaps: [
      "Heilungschance beim Basalzellkarzinom (Basaliom) in Erstdiagnose, laut Fachliteratur",
      "bei Tumoren, die nach früherer Behandlung zurückgekehrt sind",
      "Jahr, seit dem die Mohs-Chirurgie in Serbien angewendet wird",
      "Monate an subspezialierter Ausbildung nach der Facharztweiterbildung für Dermatologie",
    ],
    rolesAlt: "Illustrative Fotografie der Arbeit am Mikroskop",
    rolesA: "Drei Rollen,",
    rolesEm: "ein Arzt.",
    // TODO(lektura)
    rolesLead: "Der Arzt, der die Mohs-Chirurgie durchführt, ist zuerst Facharzt für Dermatologie und absolviert anschließend eine subspezialisierte Ausbildung mit Hunderten von Fällen. So erwirbt er die Qualifikation für drei Rollen.",
    // TODO(lektura) — alle drei Rollenbeschreibungen
    roles: [
      ["Chirurg", "Er entfernt den vom Tumor befallenen Hautanteil in einer dünnen Schicht und mit Orientierungsmarkierung."],
      ["Pathologe", "Er untersucht die Probe selbst unter dem Mikroskop und markiert, wo Tumorzellen verblieben sind."],
      ["Rekonstruktiver Chirurg", "Er verschließt die Wunde so, dass die Narbe möglichst klein und unauffällig wird."],
    ],
    indA: "Wann kommt die",
    indEm: "Mohs-Chirurgie zum Einsatz.",
    // TODO(lektura)
    indLead: "Ob die Mohs-Chirurgie die richtige Wahl ist, entscheidet der Arzt bei der Untersuchung — auf Grundlage des Befunds und der Lage der Veränderung.",
    // TODO(lektura) — alle vier Indikationsbeschreibungen
    ind: [
      ["Basalzellkarzinom (Basaliom)", "Die häufigste Hautkrebsart. Wächst langsam, dringt aber in die Tiefe, wenn es nicht vollständig entfernt wird."],
      ["Plattenepithelkarzinom", "Erfordert eine sichere Entfernung mit freien Rändern — die Mohs-Chirurgie prüft das sofort."],
      ["Gesicht, Nase, Ohren, Augenlider", "Stellen, an denen jeder Millimeter gesunder Haut für Aussehen und Funktion zählt."],
      ["Tumore, die zurückgekehrt sind", "Nach früherer Behandlung, wenn die Tumorränder mit bloßem Auge nicht klar abgrenzbar sind."],
    ],
    // TODO(lektura)
    othersLabel: "Die Mohs-Chirurgie kommt auch bei selteneren Tumoren zum Einsatz, nach fachlicher Beurteilung",
    // TODO(lektura) — alle Tumorbezeichnungen (deutsche Fachterminologie prüfen)
    otherT: ["Dermatofibrosarcoma protuberans", "Keratoakanthom", "Spindelzelltumor", "Talgdrüsenkarzinom", "Mikrozystisches adnexales Karzinom", "Merkelzellkarzinom", "M. Paget", "Atypisches Fibroxanthom", "Leiomyosarkom", "Ausgewählte oberflächliche Melanome"],
    mapA: "Die Probenkarte,",
    mapEm: "Quadrant für Quadrant.",
    // TODO(lektura)
    mapLead: "Der Arzt teilt die Probe in Quadranten und zeichnet genau ein, wo sich Tumorzellen befinden. Die nächste Schicht wird nur an dieser Stelle entnommen.",
    layerTabsAria: "Probeschichten",
    // TODO(lektura) — alle drei Schichtbeschreibungen
    layers: [
      { t: "Schicht 1", c: "Tumorzellen in den Quadranten II und III. Der Arzt markiert sie auf der Probenkarte." },
      { t: "Schicht 2", c: "Entfernt wird nur Quadrant II. Der Rest der Haut bleibt unberührt." },
      { t: "Schicht 3", c: "Die Ränder sind frei — der Saumrand ist tumorfrei. Die Wunde wird am selben Tag verschlossen." },
    ],
    cmpA: "Klassische Exzision",
    // TODO(lektura) — alle drei Vergleichspunkte
    cmpAItems: ["Die Ränder werden an Schnitten durch Stichproben geprüft", "Der Befund des Pathologen trifft nachträglich ein", "Breiterer Saum gesunder Haut, sicherheitshalber"],
    cmpB: "Mohs-Chirurgie",
    // TODO(lektura) — alle drei Vergleichspunkte
    cmpBItems: ["Untersucht wird der gesamte Rand der Probe", "Ergebnis am selben Tag, im Zentrum", "Entfernt wird nur das Gewebe mit Tumorzellen"],
    closeA: "Wie die Wunde",
    closeEm: "verschlossen wird.",
    // TODO(lektura)
    closeLead: "Das hängt von Stelle und Größe der Wunde ab. In komplexeren Fällen führt unser Plastischer Chirurg oder okuloplastischer Chirurg die Rekonstruktion durch.",
    // TODO(lektura) — alle vier Verschlussarten
    close: [
      ["Natürliche Wundheilung", "Für kleinere Wunden an günstigen Stellen."],
      ["Linearer Wundverschluss", "Die meisten Wunden: Hautüberschuss an den Seiten wird entfernt, damit die Naht in die Hautflucht passt."],
      ["Lappenplastik", "Gesunde Haut aus der unmittelbaren Nachbarschaft wird über die Wunde verlagert."],
      ["Hauttransplantat", "Haut von einer anderen Körperstelle, zum Beispiel hinter dem Ohr."],
    ],
    histA: "Von Madison",
    histEm: "nach Vračar.",
    // TODO(lektura)
    histLead: "Die Technik entstand vor fast neunzig Jahren in Amerika. Nach Serbien kam sie 2019 — durch das Engagement von Prof. dr Krunić.",
    // TODO(lektura) — alle vier historischen Einträge (Anerkennungs-/Importangaben)
    hist: [
      ["Ende der 1930er-Jahre", "Frederic E. Mohs", "Die Anfänge der Technik, damals Chemochirurgie genannt."],
      ["Mitte der 1970er-Jahre", "Perry Robins, NYU", "Histologie von Schnellgefrierschnitt-Gewebe und das erste Ausbildungsprogramm für Dermatologen."],
      ["2019.", "Serbien", "Durch das Engagement von Prof. Krunić wird die Methode in Serbien eingeführt — das vierte Land Europas, das sie offiziell anerkennt."],
      ["Sommer 2024.", "CMSD Belgrad", "Eröffnung des Zentrums für Mohs-Chirurgie und Dermatovenerologie in Vračar."],
    ],
    cenaA: "Der Preis vor",
    cenaEm: "dem ersten Anruf.",
    // TODO(lektura)
    cenaLead: "Der endgültige Preis hängt von der Anzahl der Tumorstadien und der Art des Wundverschlusses ab. Wir akzeptieren Karten und Versicherungspolicen.",
    abroadB: "Patientinnen und Patienten aus der Region und dem Ausland",
    abroadP: "Sie kommen aus Sofia, Skopje, Bukarest, Sarajevo, Podgorica, Banja Luka und Budapest. Senden Sie den Befund vorab; die Zahlung ist in EUR oder USD möglich (IBAN-Anweisung), und wenn der Eingriff einen mehrtägigen Aufenthalt erfordert, vermitteln wir Ihnen gerne eine Unterkunft.",
    // TODO(lektura) — Antworten 1–4 (Ablauf- und Nachsorgeangaben)
    faq: [
      ["Ist die Mohs-Chirurgie schmerzhaft?", "Sie wird in Lokalanästhesie durchgeführt. Sie sind wach, und die Operationsstelle ist betäubt."],
      ["Wie lange dauert der Eingriff?", "Meist ist alles an einem Tag abgeschlossen: Entfernung, Analyse im Zentrum und Wundverschluss. Die Anzahl der Schichten hängt vom Tumor ab."],
      ["Was brauche ich für die erste Untersuchung?", "Wenn Sie einen Biopsiebefund haben, senden Sie ihn vorab. Wenn nicht, beginnt alles mit einer Untersuchung beim Professor."],
      ["Was erwartet mich nach der Operation?", "Leichte Blutungen, Schwellungen und Blutergüsse. Sie erhalten Anleitungen für den Verband und die Wundpflege sowie die Termine für die Nachkontrollen."],
      ["Ich komme aus dem Ausland. Wie buche ich?", "Senden Sie den Befund vorab. Prof. dr Krunić spricht Englisch und Italienisch. Die Zahlung ist in EUR oder USD möglich, und wenn der Eingriff einen mehrtägigen Aufenthalt erfordert, vermitteln wir Ihnen gerne eine Unterkunft."],
    ],
    eduA: "Wissen, das",
    eduEm: "wir weitergeben.",
    // TODO(lektura)
    eduLead: "Mohs-Ausbildungsprogramm unter der Mentorenschaft von Prof. dr Aleksandar Krunić, für Ärzte in der Weiterbildung und Fachärzte für Dermatovenerologie. Medizinstudierende können als Beobachter teilnehmen.",
    // TODO(lektura) — alle drei Ausbildungsblöcke
    edu: [
      ["Theorie und Dermatopathologie", "Anatomie und Histologie der Haut, Tumorarten, mikroskopische Gewebeanalyse."],
      ["Praktische Ausbildung", "Assistenz, Entnahme und Aufbereitung von Proben, Rekonstruktion nach der Tumorentfernung."],
      ["Arbeit mit Patientinnen und Patienten sowie Mentoring", "Von der Diagnose bis zur Nachsorge, Fallanalysen und Publikationen."],
    ],
    eduCta: "Lebenslauf senden",
  },
  booking: {
    steps: ["Leistung", "Arzt", "Termin", "Ihre Daten"],
    sheetAria: "Terminbuchung",
    doneLabel: "Der Termin ist gebucht",
    close: "Schließen",
    seeYou: (w: string) => `Wir sehen uns am ${w[0].toUpperCase()}${w.slice(1)}.`,
    protoSmall: "Die Reservierung ist eine Prototyp-Demonstration — der Termin ist nicht wirklich gebucht, und es wird nichts an das Zentrum gesendet.",
    confirmVia: (via: string) => `Die Bestätigung kommt per ${via}. Einen Tag vor dem Termin senden wir eine Erinnerung mit dem Button „Ich bestätige”.`,
    mejl: "E-Mail",
    ticketHead: "CMSD · Vračar",
    atTime: (x: string) => `um ${x}`,
    pseudoLine: (name: string) => `Unter Pseudonym „${name}”`,
    polisaLabel: "Police: ",
    payAtCenter: "Zahlung im Zentrum, bar oder mit Karte",
    protoBig: "Prototyp: Dies ist eine Interface-Demonstration. Der Termin ist nicht reserviert, die Daten wurden nicht gesendet und es wurde nichts gespeichert.",
    addToCal: "Zum Kalender hinzufügen",
    backToSite: "Zurück zur Website",
    step0H: "Was möchten Sie buchen?",
    noteSep: " · ",
    step1H: "Bei welchem Arzt?",
    firstTerm: (day: string, date: number, time: string) => ` · erster Termin ${day} ${date}. um ${time}`,
    step2H: "Termin auswählen",
    takenAria: (x: string) => `${x}, belegt`,
    satNote: "Samstags arbeiten wir von 10 bis 14 Uhr. ",
    strikeNote: "Durchgestrichene Termine sind belegt.",
    step3H: "Nur noch Ihre Daten",
    fPseudo: "Pseudonym",
    fName: "Vor- und Nachname",
    phPseudo: "z. B. Luka",
    phName: "z. B. Milica Stanojević",
    errName: (what: string) => `Bitte geben Sie ${what} ein.`,
    errWhatPseudo: "Pseudonym",
    errWhatName: "Vor- und Nachname",
    fPhone: "Telefon",
    phPhone: "064 123 45 67",
    errPhone: "Bitte geben Sie eine Telefonnummer an, damit wir die Bestätigung senden können.",
    fEmail: "E-Mail (optional)",
    phEmail: "name@beispiel.rs",
    fIns: "Versicherung (optional)",
    noInsurance: "Ohne Versicherung",
    insHint: "Bitte rufen Sie vor dem Termin das Kontaktcenter Ihrer Versicherung zur Genehmigung an.",
    remindQ: "Wie sollen wir Sie einen Tag vor dem Termin erinnern?",
    pseudoB: "Unter Pseudonym buchen",
    // TODO(lektura)
    pseudoS: "Für Untersuchungen, bei denen Sie volle Diskretion wünschen.",
    fileB: "Befund oder Foto anhängen",
    fileSAttached: "Angehängt — im Prototyp bleibt die Datei auf Ihrem Gerät und wird nicht gesendet.",
    fileSHint: "PDF oder Bild, bis 10 MB. Optional.",
    consentA: "Mit dem Absenden stimmen Sie der Datenverarbeitung zu — ",
    consentLink: "Prototyp-Bedingungen",
    sumTitle: "Ihr Termin",
    sumSvc: "Leistung",
    byArrangement: "Dauer nach Vereinbarung",
    notSelectedFem: "nicht ausgewählt",
    sumDoc: "Arzt",
    notSelectedMasc: "nicht ausgewählt",
    sumDate: "Datum",
    locShort: "Vračar, Belgrad",
    quizLabel: "Antworten aus dem Test",
    attachLabel: "Anhang",
    sumPrice: "Preis",
    noPrice: "—",
    back: "Zurück",
    next: "Weiter",
    confirm: "Termin bestätigen",
    icsSummary: (n: string) => `CMSD – ${n}`,
  },
  legal: {
    privacy: {
      title: "Datenschutz",
      lead: "Kurz und ehrlich: Was dieser Website-Prototyp mit Daten tut — und was nicht.",
      blocks: [
        ["Was das Buchungsformular erfragt.", " Vor- und Nachname (oder Pseudonym), Telefonnummer, optional E-Mail und Name der Versicherung sowie optional ein PDF oder Foto des Befunds."],
        ["Was mit diesen Daten im Prototyp geschieht.", " Nichts. Dieser Prototyp sendet nichts und speichert nichts: Die Daten bleiben in Ihrem Browser, bis Sie die Seite schließen, die ausgewählte Datei bleibt auf Ihrem Gerät und wird nicht hochgeladen, und die angezeigten Termine sind eine Demonstration, kein echter Kalender."],
        // TODO(owner): bei Start der echten Website Institutionsname, PIB (Steuernummer) und Firmenbuchnummer ergänzen; nichts erfinden.
        ["Die echte Website.", " Vor dem Start veröffentlichen wir eine vollständige Datenschutzerklärung mit allen Angaben zur verantwortlichen Stelle — Sitz, PIB (Steuernummer) und Firmenbuchnummer — sowie zur Rechtsgrundlage der Verarbeitung von Gesundheitsdaten."],
      ],
      askLabel: "Datenanfragen und Fragen.",
      askA: " Schreiben Sie an ",
      askB: " oder rufen Sie an unter ",
      askC: " — wir antworten wie auf jede Anfrage zu personenbezogenen Daten.",
    },
  },
  alt: {
    // TODO(lektura)
    hero: "Prof. dr Krunić analysiert eine Probe unter dem Mikroskop",
    moles: "Illustrative Fotografie eines Muttermals auf dem Rücken",
    beautyImg: (name: string) => `Illustrative Fotografie: ${name}`,
    profLab: "Prof. dr Aleksandar Krunić im Labor",
  },
  // data-side copy (A5)
  team: {
    docs: {
      ak: {
        n: "Prof. dr Aleksandar Krunić",
        short: "Prof. dr Krunić",
        r: "Gründer des Zentrums · Dermatovenerologie · Mikrographische Mohs-Chirurgie",
      },
      ma: {
        n: "Spec. dr med. Mohammed Alaaraj",
        short: "Dr Alaaraj",
        r: "Dermatovenerologe",
      },
      md: {
        n: "Dr Marko Demenj",
        short: "Dr Demenj",
        r: "Facharzt für Dermatovenerologie",
      },
      zz: {
        n: "Prim. mr sci. med. Zoran Žikić",
        short: "Prim. dr Žikić",
        r: "Facharzt für Augenheilkunde · Okuloplastischer und rekonstruktiver Chirurg",
      },
    },
    h2a: "Wer Sie",
    h2em: "untersucht.",
    // TODO(lektura)
    lead: "Der operierende Arzt ist auch der Arzt, der die Probe unter dem Mikroskop betrachtet. Deshalb steht bei der Mohs-Chirurgie das Analysenergebnis noch am selben Tag fest — solange Sie noch im Zentrum sind.",
    // TODO(lektura) — alle drei Arztbeschreibungen
    others: {
      ma: "Facharztweiterbildung an der Klinik für Dermatovenerologie der Medizinischen Fakultät in Belgrad. Ästhetik und Laser; im CMSD vertieft er die Mohs-Chirurgie bei Prof. Krunić.",
      md: "Facharzt für Dermatovenerologie. Untersuchungen von Haut, Haaren und Nägeln, Dermatoskopie der Muttermale und Behandlung chronischer Hauterkrankungen.",
      zz: "Blepharoplastik der oberen und unteren Augenlider sowie Rekonstruktion nach Tumorentfernung im Augenbereich.",
    },
    // TODO(lektura) — Statistik-Bildunterschriften 1 und 2 (Akkreditierungs-/Einführungsangaben)
    stats: [
      "Jahr, seit dem Prof. Krunić Mohs-Chirurgie durchführt, akkreditiert vom American College of Mohs Surgery",
      "seit dem die Mohs-Chirurgie — durch sein Engagement — in Serbien angewendet wird",
      "Sommer, in dem das Zentrum für Mohs-Chirurgie und Dermatovenerologie gegründet wurde",
      "Ärzte: Dermatovenerologen, ein Mohs-Chirurg und ein okuloplastischer Chirurg",
    ],
    founder: "Gründer des Zentrums · Mohs-Chirurg",
    // TODO(lektura) — alle vier Zertifikatsbeschreibungen
    certs: [
      ["American Board of Dermatology", "Zertifikat für mikrographische Mohs-Chirurgie, gültig bis 2033."],
      ["American College of Mohs Surgery", "Akkreditierter Mohs-Chirurg seit über 20 Jahren; Vortragender auf Kongressen von ESMS, EADV und SSDV"],
      ["ICDP Dermatopathologie", "Spezialqualifikation des Internationalen Komitees für Dermatopathologie"],
      ["Northwestern University, Chicago", "Vorlesungen und praktische Lehre; Mentor des Mohs-Ausbildungsprogramms am CMSD"],
    ],
    profBtn: "Untersuchung beim Professor",
    freeTerms: "Freie Termine",
    missionA: "Jedem Patienten und jeder Patientin die Aufmerksamkeit, Kompetenz und Behandlungsqualität zu geben, die wir uns",
    missionEm: "für unsere eigene Familie wünschten.",
  },
  services: {
    items: {
      dermo: {
        g: "Untersuchungen",
        n: "Untersuchung und Dermatoskopie",
        d: "30 Min.",
      },
      spec: {
        g: "Untersuchungen",
        n: "Fachärztliche dermatovenerologische Untersuchung",
        d: "30 Min.",
      },
      prof: {
        g: "Untersuchungen",
        n: "Dermatovenerologische Untersuchung beim Professor",
        d: "40 Min.",
      },
      krio: {
        g: "Untersuchungen",
        n: "Kryotherapie (bis zu 5 Läsionen)",
        d: "15 Min.",
      },
      diskretno: {
        g: "Diskret",
        n: "Untersuchung auf Geschlechtskrankheiten",
        d: "30 Min.",
      },
      mohs: {
        g: "Mohs-Chirurgie",
        n: "Konsultation zur Mohs-Chirurgie",
        d: "40 Min.",
        note: "zum Preis der Untersuchung beim Professor",
      },
      botox2: {
        g: "Schöne Haut",
        n: "Botox im Gesicht, 2 Zonen",
        d: "15 Min.",
      },
      filer: {
        g: "Schöne Haut",
        n: "Hyaluronsäure-Filler 1 ml",
        d: "30 Min.",
      },
      piling: {
        g: "Schöne Haut",
        n: "Chemisches Peeling TCA 20 %/30 %",
        d: "30 Min.",
      },
      blefg: {
        g: "Augenlider",
        n: "Blepharoplastik (obere Augenlider)",
        d: "nach Vereinbarung",
      },
      blef: {
        g: "Augenlider",
        n: "Konsultation zur Blepharoplastik",
        d: "30 Min.",
        note: "den Preis bestätigen wir telefonisch",
      },
    },
  },
  prices: {
    allLabel: "Alle",
    h2a: "Rund 70 Leistungen,",
    h2em: "in Sekunden gefunden.",
    validFrom: (insurers: string) => `Alle Preise in Dinar, gültig ab 1. Dezember 2024. Zahlung in bar, mit Visa, Mastercard und DinaCard oder per Versicherungspolice: ${insurers}.`,
    catsAria: "Bereiche",
    searchPh: "Suchen: Botox, Muttermal, Nagel, Biopsie…",
    searchAria: "Preisliste durchsuchen",
    noResults: (q: string, phone: string) => `Keine Treffer für „${q}“. Schreiben Sie uns auf Viber oder rufen Sie ${phone} an.`,
    groups: {
      mohs: {
        // TODO(lektura) — Stadien-, Block- und Verschluss-Terminologie aller Zeilen
        name: "Mohs-Chirurgie",
        items: ["Mohs-Chirurgie, Tumorstadium I", "Jedes weitere Tumorstadium", "Preis pro Gewebeblock", "Primärer Wundverschluss", "Wundverschluss mit Lappenplastik oder Hauttransplantat", "Exzision von Basalzellkarzinom/Plattenepithelkarzinom", "Exzision von Basalzellkarzinom/Plattenepithelkarzinom mit Lappenplastik-/Hauttransplantatverschluss"],
      },
      pregledi: {
        name: "Untersuchungen",
        items: ["Fachärztliche dermatovenerologische Untersuchung", "Kontrolle beim Facharzt", "Dermatoskopie", "Untersuchung und Dermatoskopie", "Dermatovenerologische Untersuchung beim Professor", "Kontrolle beim Professor", "Hausbesuch"],
      },
      benigne: {
        // TODO(lektura) — Eingriffsbezeichnungen aller Zeilen
        name: "Gutartige Veränderungen",
        items: ["Intraläsionale Kenalog-Injektion", "Bleomycin-Infiltration der Läsion", "Kryotherapie (bis zu 5 Läsionen)", "Kryotherapie (10 und mehr Läsionen)", "Entfernung von Keratosen per Radiowelle bis 0,5 cm", "Entfernung von Keratosen per Radiowelle 0,5–1 cm", "Entfernung von Keratosen per Radiowelle über 1 cm", "Entfernung weicher Fibrome (pro Region)", "Entfernung von Kondylomen (anogenitaler Bereich)", "Spiegelung des Analkanals (Anoskopie)", "Therapie mit Podophyllin", "Entfernung von Warzen per Kryotherapie", "Entfernung von Molluscum contagiosum", "Exzision gutartiger Läsionen (Körper)", "Exzision gutartiger Läsionen (Gesicht)", "Korrektur eines Ektropions"],
      },
      estetska: {
        // TODO(lektura) — Behandlungsbezeichnungen aller Zeilen
        name: "Ästhetische Dermatologie",
        items: ["Multivitamin-Mesotherapie", "Mesotherapie der Kopfhaut", "Redermalisierung mit Polynukleotiden (pro Behandlung)", "Redermalisierung mit Polynukleotiden (4 Behandlungen)", "Hyaluronsäure-Filler 1 ml", "Botox im Gesicht, 1 Zone", "Botox im Gesicht, 2 Zonen", "Botox im Gesicht, 3 Zonen", "Botox bei übermäßigem Schwitzen (Handflächen/Fußsohlen)", "Anwendung von Botox bei übermäßigem Schwitzen", "Chemisches Peeling mit Salicylsäure", "Chemisches Peeling TCA 20 %/30 %", "Peeling mit flüssigem Stickstoff", "Entfernung von Äderchen, Gesicht, kleinere Zone", "Entfernung von Äderchen, Gesicht, größere Zone", "PRP-Behandlung"],
      },
      blef: {
        name: "Blepharoplastik",
        items: ["Blepharoplastik (obere Augenlider)", "Blepharoplastik (untere Augenlider)", "Blepharoplastik (beide Augenlider)"],
      },
      intervencije: {
        // TODO(lektura) — Eingriffsbezeichnungen aller Zeilen
        name: "Eingriffe und Biopsie",
        items: ["Biopsie", "Histopathologische Untersuchung", "Stanzexzision", "Shave-Exzision", "Kleiner chirurgischer Eingriff", "Großer chirurgischer Eingriff", "Sklerosierung (1 Bein)", "Sklerosierung (beide Beine)", "Inzision", "Stanzbiopsie"],
      },
      nokti: {
        name: "Nägel und Sonstiges",
        items: ["Entfernung des eingewachsenen Zehennagels", "Entfernung des Nagels und der Nagelmatrix", "Entfernung von Hühneraugen/Druckblasen mit Lokalanästhesie", "Subkutane/intramuskuläre Injektion", "Infusion", "Intravenöse Injektion", "Wundverband", "Zeckenentfernung"],
      },
    },
  },
  beauty: {
    h2a: "Der Preis steht fest,",
    h2em: "bevor Sie fragen.",
    // TODO(lektura)
    lead: "Feuchtigkeit, Textur, Volumen und Lidkorrektur — nach fachlicher Beurteilung. Wählen Sie eine Behandlung und sehen Sie sofort den Preis und den ersten freien Termin.",
    tabsAria: "Behandlungen",
    fRadi: "Wirkt",
    fPrvi: "Erster Termin",
    chooseOpt: "Option wählen",
    cena: "Preis",
    remB: "An die nächste Behandlung erinnern",
    remS: "Wir melden uns per Viber, wenn es soweit ist.",
    pick: {
      botoks: "Botox im Gesicht, ",
      redermalizacija: "Redermalisierung, ",
      blef: "Blepharoplastik, ",
      dMid: "30–45 Min.",
      // TODO(lektura)
      blefNote: "vor dem Eingriff ist eine Untersuchung obligatorisch",
    },
    botoks: {
      k: "Botox",
      // TODO(lektura)
      h: "Mimische Falten — ohne Operation.",
      // TODO(lektura)
      p: "Botox entspannt die Muskeln, die Falten auf der Stirn, zwischen den Augenbrauen und um die Augen bilden. Die Behandlung führt ein Dermatologe in der Praxis durch.",
      // TODO(lektura) — Faktenzeile „Wirkung: bis zu 3 Monate“
      f: [
          ["Dauer", "10–15 Min."],
          ["Wirkung", "bis zu 3 Monate"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["1 Zone", "z. B. Stirn"],
          ["2 Zonen", "Stirn und zwischen den Augenbrauen"],
          ["3 Zonen", "Stirn, zwischen den Augenbrauen, Augenpartie"],
          ["Übermäßiges Schwitzen", "Handflächen oder Fußsohlen"]
        ],
    },
    fileri: {
      k: "Filler",
      // TODO(lektura)
      h: "Volumen und Kontur — natürlich.",
      // TODO(lektura)
      p: "Hyaluronsäure gibt Lippen und Wangen Volumen zurück und mildert tiefere Falten.",
      f: [
          ["Menge", "je 1 ml"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["Hyaluronsäure-Filler", "1 ml"]
        ],
    },
    mezoterapija: {
      k: "Mesotherapie",
      // TODO(lektura)
      h: "Vitamine, genau dort, wo die Haut sie braucht.",
      // TODO(lektura)
      p: "Mikroinjektionen mit Vitaminen und Mineralstoffen für frische Haut im Gesicht oder zur Kräftigung der Haare.",
      f: [
          ["Für", "Gesicht oder Haare"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["Multivitamin-Mesotherapie", "Gesicht"],
          ["Mesotherapie der Kopfhaut", "Haare"]
        ],
    },
    piling: {
      k: "Chemisches Peeling",
      // TODO(lektura)
      h: "Gleichmäßigerer Teint, weniger Flecken.",
      // TODO(lektura)
      p: "Kontrollierte Abtragung der obersten Hautschicht — für einen gleichmäßigeren Teint sowie bei Akne und Pigmentflecken.",
      f: [
          ["Arten", "Salicyl, TCA, flüssiger Stickstoff"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["Peeling mit Salicylsäure", "milder"],
          ["Chemisches Peeling TCA 20 %/30 %", "tiefer"],
          ["Peeling mit flüssigem Stickstoff", "lokal"]
        ],
    },
    prp: {
      k: "PRP",
      // TODO(lektura)
      h: "Eigenes Plasma für Haut und Haare.",
      // TODO(lektura)
      p: "Thrombozytenreiches Plasma — für Gesicht, Hals, Dekolleté oder Haare, mit oder ohne Zusatz von Vitaminen und Hyaluronsäure.",
      f: [
          ["Für", "Gesicht, Hals, Dekolleté, Haare"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["PRP-Behandlung", "abhängig von der Region"]
        ],
    },
    redermalizacija: {
      k: "Redermalisierung",
      // TODO(lektura)
      h: "Hauterneuerung von innen.",
      // TODO(lektura)
      p: "Polynukleotide fördern die Erneuerung und Elastizität der Haut. Die besten Ergebnisse erzielt eine Serie von Behandlungen.",
      f: [
          ["Serie", "4 Behandlungen"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["Pro Behandlung", "1 Behandlung"],
          ["Paket", "4 Behandlungen"]
        ],
    },
    blefaroplastika: {
      k: "Blepharoplastik",
      // TODO(lektura)
      h: "Ausgeruhter Blick — ohne Hautüberschuss.",
      // TODO(lektura)
      p: "Operative Korrektur der oberen und unteren Augenlider. Durchgeführt von einem okuloplastischen Chirurgen, nach Untersuchung und Absprache der Erwartungen.",
      f: [
          ["Augenlider", "oben, unten oder beide"]
        ],
      doc: "Prim. dr Žikić",
      o: [
          ["Obere Augenlider", "Blepharoplastik"],
          ["Untere Augenlider", "Blepharoplastik"],
          ["Beide Augenlider", "oben und unten"]
        ],
    },
  },
  zdrava: {
    h2a: "Eine Hautveränderung?",
    h2em: "Verschieben Sie die Untersuchung nicht.",
    lead: "Beantworten Sie sechs Fragen. Wenn eine Untersuchung nötig ist, sehen Sie sofort die freien Termine. Ohne Formular und ohne Warten auf einen Anruf.",
    // TODO(lektura) — Reihen 1, 3 und 4 (Vorsorge-/Eingriffsangaben)
    rows: [
      { h: "Untersuchung und Dermatoskopie", p: "Untersuchung der gesamten Haut und der Muttermale mit dem Dermatoskop. Empfehlung: einmal jährlich." },
      { h: "Untersuchung beim Professor", p: "Dermatovenerologische Untersuchung bei Prof. dr Aleksandar Krunić." },
      { h: "Kryotherapie", p: "Entfernung von Warzen und Keratosen durch Vereisung, bis zu 5 Veränderungen." },
      { h: "Diskrete Untersuchung", p: "Geschlechtskrankheiten — mit voller Diskretion und der Möglichkeit eines Pseudonyms." },
    ],
    title: "Test: Hautveränderungen",
    done: "Fertig",
    back: "Vorherige Frage",
    // TODO(lektura)
    disclaimer: "Der Test ersetzt keine Untersuchung, hilft Ihnen aber, nichts aufzuschieben.",
    result: "Ergebnis",
    // TODO(lektura)
    riskHigh: "Wir empfehlen, einen Vorsorgetermin beim Hautarzt zu buchen.",
    // TODO(lektura)
    riskLow: "Ihre Haut ist derzeit in gutem Zustand — beobachten Sie dennoch mögliche Veränderungen.",
    // TODO(lektura)
    riskHighBody: (price: string) => `Die Veränderung sollte ein Arzt mit dem Dermatoskop ansehen. Untersuchung und Dermatoskopie dauern etwa 30 Minuten und kosten ${price}.`,
    // TODO(lektura)
    riskLowBody: "Zur Kontrolle der Muttermale genügt meist eine Untersuchung einmal im Jahr. Wir können Sie gerne erinnern.",
    freeSlots: "Nächste freie Termine",
    photoHint: "Fügen Sie ein Foto der Veränderung hinzu (optional). Der Arzt sieht es vor der Untersuchung.",
    photoAttached: (name: string) => `${name} · angehängt`,
    otherTime: "Anderer Termin",
    retry: "Test wiederholen",
    remindBtn: "In 12 Monaten erinnern",
    bookAnyway: "Trotzdem Untersuchung buchen",
    noRisk: "ohne risikoreiche Antworten",
    // TODO(lektura)
    moreLine: "Außerdem: Kondylome, Erkrankungen von Haaren und Nägeln, Entfernung von Keratosen und Fibromen, Biopsie mit Histopathologie und Hausbesuche.",
    moreLink: "Zur vollständigen Preisliste",
    quiz: {
      // TODO(lektura) — alle sechs Testfragen (Anamnese-Formulierungen)
      questions: ["Haben Sie eine neue Hautveränderung?", "Verändert sich diese Veränderung im Laufe der Zeit?", "Blutet sie?", "Verursacht die Veränderung Schmerzen oder Juckreiz?", "Hatten Sie früher schon einmal solche Veränderungen?", "Hat jemand in Ihrer Familie eine ähnliche Hautveränderung — oder hatte sie einmal?"],
      tags: ["neu", "verändert sich", "blutet", "Schmerz oder Juckreiz", "frühere Veränderungen", "Familie"],
      yes: "Ja",
      no: "Nein",
    },
  },
  mohs: {
    h2a: "Der Tumor wird Schicht für Schicht entfernt, bis das Mikroskop bestätigt,",
    h2em: "dass die Ränder frei sind.",
    // TODO(lektura)
    lead: "Mohs-Chirurgie bei Basalzellkarzinom (Basaliom) und Plattenepithelkarzinom, besonders im Gesicht, an Nase, Ohren und Augenlidern. Der operierende Arzt untersucht die Probe selbst — so bleibt gesunde Haut erhalten, und die Narbe wird so klein wie möglich.",
    // TODO(lektura) — alle drei Bildunterschriften (Schichtablauf)
    caps: [
      ["Schicht 1 · Tumorzellen in den Quadranten II und III", "Der Arzt markiert sie auf der Probenkarte."],
      ["Schicht 2 · entfernt wird nur Quadrant II", "Der Rest der Haut bleibt unberührt."],
      ["Schicht 3 · die Ränder sind frei", "Die Wunde wird am selben Tag verschlossen."],
    ],
    // TODO(lektura) — Preiszeilen (Stadien-/Verschlussterminologie)
    ptable: ["Mohs-Chirurgie, Tumorstadium I", "Jedes weitere Stadium", "Primärer Wundverschluss", "Wundverschluss mit Lappenplastik oder Hauttransplantat"],
    abroad: "Aus dem Ausland? Schreiben Sie uns auf Englisch, Russisch oder Deutsch.",
    moreLink: "Alles über die Mohs-Chirurgie",
    mapAria: "Probenkarte nach Quadranten",
    drop: {
      q: "Haben Sie einen Biopsiebefund?",
      ready: "Der Befund ist da. Im Prototyp bleibt die Datei auf Ihrem Gerät — es wird nichts gesendet. Wählen Sie einen Termin für die Konsultation beim Professor.",
      short: "PDF oder Bild hierher ziehen.",
      long: "Ziehen Sie ein PDF oder ein Bild hierher. Wir melden uns mit einem Terminvorschlag für die Konsultation beim Professor.",
      pickBtn: "Termin auswählen",
      pickFile: "Datei auswählen",
    },
    // TODO(lektura) — alle fünf Ablaufschritte (Beschreibung des Mohs-Ablaufs)
    steps: [
        {
          t: "Vorbereitung",
          d: "Der Arzt markiert die Veränderung und setzt die Lokalanästhesie. Sie sind wach und haben keine Schmerzen.",
          time: "Ankunft",
        },
        {
          t: "Erste Schicht",
          d: "Der sichtbare Teil des Tumors wird mit einer dünnen Hautschicht darum herum entfernt.",
          time: "Entfernung",
        },
        {
          t: "Mikroskop",
          d: "Die Probe wird eingefroren und sofort im Zentrum untersucht. Sie warten bequem.",
          time: "Analyse",
        },
        {
          t: "Nur wo nötig",
          d: "Bleibt eine Tumorzelle zurück, wird die nächste Schicht nur an dieser Stelle der Karte entfernt.",
          time: "wiederholt",
        },
        {
          t: "Verschluss",
          d: "Die Wunde wird mit Naht oder Rekonstruktion verschlossen. Nachkontrolle nach Vereinbarung.",
          time: "am selben Tag",
        }
      ],
  },
  knowledge: {
    h2a: "Die Fragen, die Sie uns stellen,",
    h2em: "die Antworten unserer Ärzte.",
    leadA: "Kurze Videoantworten von Instagram ",
    leadIg: "@cmsd_dr_krunic_beograd",
    leadB: " und Texte unserer Ärzte, verknüpft mit den Leistungen.",
    reels: ["Mythen", "Woran Sie es erkennen", "Kleine Veränderungen", "PRP"],
    videoAria: (title: string, ep: string) => `Video: ${title} ${ep}`,
    faqTitle: "Häufige Fragen",
    answersCount: "32 Antworten",
    faqFirstQ: "Wann ist der erste freie Termin?",
    faqFirstA: (day: string, time: string) => `Aktuell: ${day} um ${time}. Freie Termine für jede Leistung und jeden Arzt sehen Sie bei der Buchung — und reservieren sie direkt dort.`,
    faqFirstAFallback: "Freie Termine sehen Sie bei der Buchung.",
    faq: [
        ["Haben Sie samstags geöffnet?", "Ja, von 10 bis 14 Uhr. Samstags sind Untersuchungen, Behandlungen, Verbandswechsel und Therapieanwendungen möglich. An Werktagen haben wir von 10 bis 20 Uhr geöffnet."],
        ["Kann ich meine private Krankenversicherung nutzen?", "Das CMSD arbeitet mit den Versicherern Uniqa, Wiener Städtische, DDOR, Triglav, Milenijum, Globos und Sava zusammen. Prüfen Sie vor der Buchung den Versicherungsschutz und holen Sie die Genehmigung Ihres Versicherers ein."],
        ["Wie kann ich die Leistung bezahlen?", "In bar, mit Visa, Mastercard und DinaCard, per Banküberweisung, mit Versicherungspolice oder durch Zahlung aus dem Ausland in EUR oder USD."],
        // TODO(lektura)
        ["Sind Hausbesuche möglich?", "Ja. Art der Leistung, Datum und Uhrzeit werden vorher mit dem Dermatovenerologen vereinbart. Ein Hausbesuch kostet 15.000 RSD."],
        // TODO(lektura)
        ["Wie oft sollte man zur Untersuchung kommen?", "Die jährliche Untersuchung ist die Gelegenheit für eine reguläre Hautkontrolle. Die Häufigkeit passen wir Ihrem persönlichen Risiko an, und neue Beschwerden sind ein Grund für einen früheren Termin."],
        // TODO(lektura)
        ["Führen Sie Hautbiopsien durch?", "Ja. Die Probe wird in Lokalanästhesie entnommen und analysiert — für eine genauere Diagnose und die Auswahl der Therapie."],
        // TODO(lektura)
        ["Können Aknen auch nach der Pubertät auftreten?", "Ja. Bei der Untersuchung werden hormonelle Faktoren, Stress, Gewohnheiten und Pflegeprodukte berücksichtigt. Auch Aknenarben können behandelt werden, unter anderem mit Mesotherapie."],
        ["Darf eine Begleitperson im Zentrum warten?", "Ja — Wartezimmer, Erfrischungen und Wi-Fi stehen zur Verfügung."],
        ["Gibt es in der Nähe Parkplätze?", "In der Umgebung gibt es bewirtschaftete Parkzonen sowie öffentliche Parkplätze und Parkhäuser."]
      ],
    articles: [
        // TODO(lektura)
        {
          c: "Schöne Haut",
          k: "Anti-Aging",
          t: "5 Behandlungen zur Verjüngung ohne operative Eingriffe",
        },
        // TODO(lektura)
        {
          c: "Gesunde Haut",
          k: "Prävention",
          t: "So finden Sie die beste Sonnenschutzcreme für Ihren Hauttyp",
        },
        // TODO(lektura)
        {
          c: "Gesunde Haut",
          k: "Pflege",
          t: "Die besten Gewohnheiten für die Pflege empfindlicher Haut — Empfehlungen eines Dermatologen",
        }
      ],
  },
  abcde: {
    h2a: "Melanom lässt sich",
    h2em: "früh erkennen.",
    // TODO(lektura)
    lead: "Die dermatoskopische Untersuchung der Muttermale und die Beobachtung von Veränderungen dienen der frühen Erkennung von Melanomen. Die ABCDE-Regel hilft Ihnen zu wissen, was Sie dem Arzt zeigen sollten.",
    lensFree: "Dermatoskop · 2,6-fache Vergrößerung",
    // TODO(lektura)
    note: "Ein Melanom kann auch kleiner als 6 mm sein. Wenn Sie eine neue Veränderung bemerken oder sich ein bestehendes Muttermal verändert, zeigen Sie sie einem Dermatologen.",
    btnQuiz: "Machen Sie den Test mit 6 Fragen",
    // TODO(lektura) — alle fünf ABCDE-Kriterien
    items: [
        {
          l: "A",
          t: "Asymmetrie",
          d: "Die beiden Hälften der Veränderung sind unterschiedlich.",
        },
        {
          l: "B",
          t: "Begrenzung",
          d: "Unregelmäßige, ausgefranste oder unscharfe Ränder.",
        },
        {
          l: "C",
          t: "Farbe",
          d: "Mehrere Farbtöne in derselben Veränderung: braun, schwarz, rot.",
        },
        {
          l: "D",
          t: "Durchmesser",
          d: "Häufig größer als 6 mm — ein Melanom kann aber auch kleiner sein.",
        },
        {
          l: "E",
          t: "Entwicklung",
          d: "Die Veränderung von Größe, Form oder Farbe im Laufe der Zeit.",
        }
      ],
  },
  // band, reviews, contact, booking, mohsPage, legal, alt + the chrome keys of
  // zdrava/abcde/mohs/beauty/prices/team/knowledge — added with their extraction
  // group commits (A6–A11), lifted byte-for-byte from the live UI at wiring time.
} satisfies Sr;
export default de;
