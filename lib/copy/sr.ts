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
    enNote: "Više sadržaja na engleskom uskoro · More English content coming soon", // removed together with its JSX in B5
  },
  header: {
    ribbonB: "Prototip novog sajta",
    ribbonRest: "Enigma IT · Zakazivanje je ovde samo prikaz i ne šalje podatke",
    ribbonCloseAria: "Zatvori obaveštenje",
    homeAria: "CMSD početna",
    menuAria: "Glavni meni",
    openMenuAria: "Otvori meni",
    drawerAria: "Meni",
    closeMenuAria: "Zatvori meni",
  },
  common: {
    book: "Zakaži termin", bookShort: "Zakaži", big: "Veća slova",
    hours: "Pon–pet 10–20 · Sub 10–14",
    hoursUtil: { weekdays: "Pon–pet", wh1: "10–20", sat: "Sub", wh2: "10–14" }, // Header ribbon strip fragments
    naUpit: "na upit", od: "od ", do: "–", cenaOd: "cena od",
    call: "Pozovi", back: "Nazad", nextStep: "Dalje",
    layerIx: (i: number, n: number) => `Sloj ${i} / ${n}`,
    mapAria: "Mapa: CMSD, Požarevačka 32, Vračar",
    mapPin: "CMSD, Požarevačka 32",
    resultsSuffix: "rez.", clearSearch: "Obriši pretragu",
    noResults: (q: string, phone: string) => `Nema rezultata za „${q}”. Pišite nam na Viber ili pozovite ${phone}.`,
    close: "Zatvori",
  },
  toasts: {
    bigOn: "Veća slova su uključena.",
    bigOff: "Veća slova su isključena.",
    reminder: "Podsetnik za godišnju kontrolu je uključen (prototip).",
    igVideo: "U pravom sajtu ovde se pušta video sa Instagrama.",
    article: "Članak se otvara na posebnoj strani bloga.",
  },
  band: {
    aria: "Sertifikati i činjenice",
    items: [
      ["American Board of Dermatology", "Mohs hirurgija"],
      ["ICDP", "dermatopatologija"],
      ["Northwestern University", "Chicago"],
      ["American College", "of Mohs Surgery"],
      ["3.804+", "pacijenata od 2024."],
      ["7 osiguravajućih", "kuća"],
    ],
  },
  reviews: {
    h2a: "Šta kažu",
    h2em: "naši pacijenti.",
    sum: "Odabrane Google recenzije sa pet zvezdica, iz istog izbora koji Centar prikazuje na svom sajtu. Zaustavite traku mišem da pročitate.",
    starsAria: "5 od 5 zvezdica",
    google: "Google recenzija",
    playAria: "Pokreni prikaz recenzija",
    pauseAria: "Pauziraj prikaz recenzija",
    play: "Pusti",
    pause: "Pauza",
    allLink: "Pogledaj sve recenzije na Google-u",
  },
  contact: {
    h2a: "Vračar,",
    h2em: "Požarevačka 32.",
    lead: "Najbrže je da termin zakažete online. Ako više volite razgovor, pozovite ili nam pišite na Viber, WhatsApp ili Telegram.",
    emailNote: "Za nalaze, pitanja i saradnju",
    parkB: "Parking zone i javne garaže u okolini",
    parkS: "U Centru: čekaonica, osveženje i Wi-Fi za pratnju",
    payB: "Gotovina, Visa, Mastercard, DinaCard, transfer",
    payS: "Iz inostranstva u EUR ili USD, uz broj predračuna",
    bViber: "Viber",
    bWhatsapp: "WhatsApp",
    bTelegram: "Telegram",
    bookOnline: "Zakaži online",
    insHeading: "Polise dobrovoljnog osiguranja",
    howTo: "Kako do nas",
    giant: "Sloj po sloj.",
    footCopy: (name: string) => `© 2026 ${name}, Beograd`,
    footProto: "Prototip dizajna: Enigma IT",
    footPrivacy: "Privatnost podataka",
    toastApp: (app: string) => `U pravom sajtu se otvara ${app} razgovor sa Centrom.`,
  },
  mohsPage: {
    altEye: "Prof. dr Krunić tokom Mohs hirurgije",
    h1Aria: "Sloj po sloj.",
    h1a: "Sloj",
    h1b: "po ",
    h1em: "sloj.",
    lead: "Mohs mikrografska hirurgija uklanja rak kože u tankim slojevima. Svaki sloj se odmah pregleda pod mikroskopom u Centru, i uklanja se dalje samo tamo gde je potrebno. Zdrava koža ostaje, ožiljak je što manji.",
    pills: ["Jedna poseta", "Lokalna anestezija", "Analiza istog dana", "Hirurg je i patolog"],
    btnBook: "Zakaži konsultaciju",
    btnSend: "Pošalji nalaz biopsije",
    timelineAria: "Vremenska linija: vaš dan u Centru — listajte strelicama",
    danA: "Vaš dan",
    danEm: "u Centru.",
    danIntro: "Od dolaska do zatvaranja rane, najčešće u toku jednog dana. Skrolujte kroz korake.",
    gsA: "Zlatni standard",
    gsEm: "za rak kože.",
    gsLead: "Mohs mikrografska hirurgija danas je standard za lečenje određenih tipova karcinoma kože: visoka stopa izlečenja, uz minimalne estetske posledice.",
    gsCaps: [
      "verovatnoća izlečenja bazocelularnog karcinoma kod prve dijagnoze, prema literaturi",
      "kod tumora koji su se vratili posle ranijeg lečenja",
      "godina od koje se Mohs hirurgija primenjuje u Srbiji",
      "meseci subspecijalističke obuke posle specijalizacije iz dermatologije",
    ],
    rolesAlt: "Ilustrativna fotografija rada uz mikroskop",
    rolesA: "Tri uloge,",
    rolesEm: "jedan lekar.",
    rolesLead: "Lekar koji izvodi Mohs hirurgiju prvo je specijalista dermatologije, a zatim prolazi subspecijalističku obuku kroz stotine slučajeva. Tako postaje osposobljen za tri uloge.",
    roles: [
      ["Hirurg", "Uklanja kancerogeni deo kože, u tankom sloju i uz mapu orijentacije."],
      ["Patolog", "Sam pregleda uzorak pod mikroskopom i označava gde su ostale ćelije tumora."],
      ["Rekonstruktivni hirurg", "Zatvara ranu tako da ožiljak bude što manji i što manje vidljiv."],
    ],
    indA: "Kada se radi",
    indEm: "Mohs hirurgija.",
    indLead: "O tome da li je Mohs pravi izbor odlučuje lekar na pregledu, na osnovu nalaza i mesta promene.",
    ind: [
      ["Bazocelularni karcinom", "Najčešći rak kože. Raste sporo, ali se širi u dubinu ako se ne ukloni u celosti."],
      ["Planocelularni karcinom", "Zahteva sigurno uklanjanje sa čistim ivicama, što Mohs proverava odmah."],
      ["Lice, nos, uši, kapci", "Mesta gde je svaki milimetar zdrave kože važan za izgled i funkciju."],
      ["Tumori koji su se vratili", "Posle ranijeg lečenja, kada ivice tumora nisu jasne golim okom."],
    ],
    othersLabel: "Mohs se primenjuje i kod ređih tumora, posle stručne procene",
    otherT: ["Dermatofibrosarkom protuberans", "Keratoakantom", "Tumor vretenastih ćelija", "Karcinom lojnice", "Mikrocistični adneksalni karcinom", "Karcinom Merkelovih ćelija", "Pagetova bolest", "Atipični fibroksantom", "Lejomiosarkom", "Odabrani površinski melanomi"],
    mapA: "Mapa uzorka,",
    mapEm: "kvadrant po kvadrant.",
    mapLead: "Lekar deli uzorak na kvadrante i beleži tačno gde su ćelije tumora. Sledeći sloj se uzima samo sa tog mesta.",
    layerTabsAria: "Sloji uzorka",
    layers: [
      { t: "Sloj 1", c: "Ćelije tumora u kvadrantima II i III. Lekar ih označava na mapi uzorka." },
      { t: "Sloj 2", c: "Uklanja se samo kvadrant II. Ostatak kože ostaje netaknut." },
      { t: "Sloj 3", c: "Ivice su čiste. Rana se zatvara istog dana." },
    ],
    cmpA: "Klasična ekscizija",
    cmpAItems: ["Ivice se proveravaju na uzorcima preseka", "Nalaz patologa stiže naknadno", "Šira margina zdrave kože, za svaki slučaj"],
    cmpB: "Mohs hirurgija",
    cmpBItems: ["Pregleda se cela ivica uzorka", "Rezultat istog dana, u Centru", "Uklanja se samo tkivo sa tumorom"],
    closeA: "Kako se",
    closeEm: "zatvara rana.",
    closeLead: "Zavisi od mesta i veličine rane. U složenijim slučajevima rekonstrukciju radi naš plastični ili okuloplastični hirurg.",
    close: [
      ["Prirodno zarastanje", "Za manje rane na pogodnim mestima."],
      ["Linearni šav", "Većina rana: višak kože sa strana se uklanja da šav legne u ravan kože."],
      ["Flap", "Zdrava koža iz neposredne blizine prenosi se preko rane."],
      ["Graft", "Koža sa drugog dela tela, na primer iza uha."],
    ],
    histA: "Od Medisona",
    histEm: "do Vračara.",
    histLead: "Tehnika je nastala u Americi pre skoro devedeset godina. U Srbiju je stigla 2019, zalaganjem Prof. dr Krunića.",
    hist: [
      ["kasne 1930-e", "Frederic E. Mohs", "Počeci tehnike, tada nazvane hemohirurgija."],
      ["sredina 1970-ih", "Perry Robins, NYU", "Histologija svežeg smrznutog tkiva i prvi program obuke za dermatologe."],
      ["2019.", "Srbija", "Zalaganjem Prof. Krunića metoda se uvodi u Srbiju, četvrtu zemlju u Evropi koja je zvanično priznaje."],
      ["leto 2024.", "CMSD Beograd", "Otvoren Centar za Mohs hirurgiju i dermatovenerologiju na Vračaru."],
    ],
    cenaA: "Cena pre",
    cenaEm: "prvog poziva.",
    cenaLead: "Konačna cena zavisi od broja stadijuma i načina zatvaranja rane. Prihvatamo kartice i polise osiguranja.",
    abroadB: "Pacijenti iz regiona i inostranstva",
    abroadP: "Dolaze nam iz Sofije, Skoplja, Bukurešta, Sarajeva, Podgorice, Banjaluke i Budimpešte. Pošaljite nalaz unapred; plaćanje je moguće u EUR ili USD (IBAN uputstvo), a ako zahvat traži da ostanete nekoliko dana, predlažemo smeštaj.",
    faq: [
      ["Da li je Mohs hirurgija bolna?", "Radi se u lokalnoj anesteziji. Budni ste, a mesto operacije je umrtvljeno."],
      ["Koliko traje?", "Najčešće se sve završava u toku jednog dana: uklanjanje, analiza u Centru i zatvaranje rane. Broj slojeva zavisi od tumora."],
      ["Šta mi treba za prvi pregled?", "Ako imate nalaz biopsije, pošaljite ga unapred. Ako nemate, počinje se pregledom kod profesora."],
      ["Šta mogu da očekujem posle operacije?", "Blago krvarenje, otok i modrice. Dobijate uputstva za previjanje i negu rane i termine kontrola."],
      ["Dolazim iz inostranstva. Kako da zakažem?", "Pošaljite nalaz unapred. Prof. dr Krunić govori engleski i italijanski. Plaćanje je moguće u EUR ili USD, a ako zahvat traži da ostanete nekoliko dana, predlažemo smeštaj."],
    ],
    eduA: "Znanje koje",
    eduEm: "prenosimo dalje.",
    eduLead: "Program Mohs obuke pod mentorstvom Prof. dr Aleksandra Krunića, za specijalizante i specijaliste dermatovenerologije. Studenti medicine mogu da prisustvuju kao posmatrači.",
    edu: [
      ["Teorija i dermatopatologija", "Anatomija i histologija kože, tipovi maligniteta, mikroskopska analiza tkiva."],
      ["Praktična obuka", "Asistiranje, uzimanje i priprema uzoraka, rekonstrukcija posle uklanjanja tumora."],
      ["Rad sa pacijentima i mentorstvo", "Od dijagnoze do postoperativne nege, analiza slučajeva i publikacija."],
    ],
    eduCta: "Pošaljite biografiju",
  },
  alt: {
    hero: "Prof. dr Krunić analizira uzorak pod mikroskopom",
    moles: "Ilustrativna fotografija mladeža na leđima",
    beautyImg: (name: string) => `Ilustrativna fotografija: ${name}`,
    profLab: "Prof. dr Aleksandar Krunić u laboratoriji",
  },
  // data-side copy (A5): lifted byte-for-byte from lib/data.ts
  team: {
    docs: {
      ak: {
        n: "Prof. dr Aleksandar Krunić",
        short: "Prof. dr Krunić",
        r: "Osnivač centra · dermatovenerologija · Mohs mikrografska hirurgija",
      },
      ma: {
        n: "Spec. dr med. Mohammed Alaaraj",
        short: "Dr Alaaraj",
        r: "Dermatovenerolog",
      },
      md: {
        n: "Dr Marko Demenj",
        short: "Dr Demenj",
        r: "Specijalista dermatovenerologije",
      },
      zz: {
        n: "Prim. mr sci. med. Zoran Žikić",
        short: "Prim. dr Žikić",
        r: "Oftalmolog · okuloplastični i rekonstruktivni hirurg",
      },
    },
    h2a: "Ko vas",
    h2em: "pregleda.",
    lead: "Lekar koji operiše je i lekar koji gleda uzorak pod mikroskopom. Zato se kod Mohs hirurgije rezultat analize zna istog dana, dok ste još u Centru.",
    others: {
      ma: "Specijalizacija na Klinici za dermatovenerologiju Medicinskog fakulteta u Beogradu. Estetika i laseri; u CMSD usavršava Mohs hirurgiju uz Prof. Krunića.",
      md: "Specijalista dermatovenerologije. Pregledi kože, kose i noktiju, dermoskopija mladeža i lečenje hroničnih bolesti kože.",
      zz: "Blefaroplastika gornjih i donjih kapaka i rekonstrukcija posle uklanjanja tumora u predelu oka.",
    },
    stats: [
      "godina Prof. Krunić radi Mohs hirurgiju, akreditovan od American College of Mohs Surgery",
      "od kada se Mohs hirurgija, njegovim zalaganjem, primenjuje u Srbiji",
      "leto u kom je osnovan Centar za Mohs hirurgiju i dermatovenerologiju",
      "lekara: dermatovenerolozi, Mohs hirurg i okuloplastični hirurg",
    ],
    founder: "Osnivač centra · Mohs hirurg",
    certs: [
      ["American Board of Dermatology", "Sertifikat za mikrografsku (Mohs) hirurgiju, važi do 2033."],
      ["American College of Mohs Surgery", "Akreditovani Mohs hirurg više od 20 godina; predavač na kongresima ESMS, EADV i SSDV"],
      ["ICDP dermatopatologija", "Specijalna kvalifikacija Međunarodnog komiteta za dermatopatologiju"],
      ["Northwestern University, Chicago", "Predavanja i praktična nastava; mentor programa Mohs obuke u CMSD"],
    ],
    profBtn: "Pregled profesora",
    freeTerms: "Slobodni termini",
    missionA: "Da svakom pacijentu pružimo pažnju, stručnost i kvalitet nege kakav bismo želeli",
    missionEm: "za sopstvenu porodicu.",
  },
  services: {
    items: {
      dermo: {
        g: "Pregledi",
        n: "Pregled i dermoskopija",
        d: "30 min",
      },
      spec: {
        g: "Pregledi",
        n: "Specijalistički dermatovenerološki pregled",
        d: "30 min",
      },
      prof: {
        g: "Pregledi",
        n: "Dermatovenerološki pregled profesora",
        d: "40 min",
      },
      krio: {
        g: "Pregledi",
        n: "Krioterapija (do 5 lezija)",
        d: "15 min",
      },
      diskretno: {
        g: "Diskretno",
        n: "Pregled za polno prenosive bolesti",
        d: "30 min",
      },
      mohs: {
        g: "Mohs hirurgija",
        n: "Konsultacija za Mohs hirurgiju",
        d: "40 min",
        note: "po ceni pregleda profesora",
      },
      botox2: {
        g: "Lepa koža",
        n: "Botoks lica, 2 regije",
        d: "15 min",
      },
      filer: {
        g: "Lepa koža",
        n: "Hijaluronski fileri 1 mL",
        d: "30 min",
      },
      piling: {
        g: "Lepa koža",
        n: "Hemijski piling TCA 20%/30%",
        d: "30 min",
      },
      blefg: {
        g: "Kapci",
        n: "Blefaroplastika (gornji kapci)",
        d: "po dogovoru",
      },
      blef: {
        g: "Kapci",
        n: "Konsultacija za blefaroplastiku",
        d: "30 min",
        note: "cenu potvrđujemo telefonom",
      },
    },
  },
  prices: {
    allLabel: "Sve",
    h2a: "Oko 70 usluga,",
    h2em: "nađenih za sekundu.",
    validFrom: (insurers: string) => `Sve cene su u dinarima, važe od 1. decembra 2024. Plaćanje gotovinom, karticama Visa, Mastercard i DinaCard, ili polisom: ${insurers}.`,
    catsAria: "Oblasti",
    searchPh: "Pretražite: botoks, mladež, nokat, biopsija…",
    searchAria: "Pretraga cenovnika",
    noResults: (q: string, phone: string) => `Nema rezultata za „${q}”. Pišite nam na Viber ili pozovite ${phone}.`,
    groups: {
      mohs: {
        name: "Mohs hirurgija",
        items: ["Mohs hirurgija, I stadijum tumora", "Svaki sledeći stadijum tumora", "Cena po bloku", "Primarno zatvaranje", "Flap/graft zatvaranje", "Ekscizija BCC/SCC", "Ekscizija BCC/SCC sa flap/graft zatvaranjem"],
      },
      pregledi: {
        name: "Pregledi",
        items: ["Specijalistički dermatovenerološki pregled", "Kontrolni specijalistički pregled", "Dermoskopija", "Pregled i dermoskopija", "Dermatovenerološki pregled profesora", "Kontrolni pregled profesora", "Kućna poseta"],
      },
      benigne: {
        name: "Benigne promene",
        items: ["Aplikacija kenaloga intraleziono", "Infiltracija lezije bleomicinom", "Krioterapija (do 5 lezija)", "Krioterapija (10 i više lezija)", "Uklanjanje keratoza radiotalasima do 0,5 cm", "Uklanjanje keratoza radiotalasima 0,5–1 cm", "Uklanjanje keratoza radiotalasima preko 1 cm", "Uklanjanje mekih fibroma (po regiji)", "Uklanjanje kondiloma (anogenitalna regija)", "Anoskopija", "Terapija podofilinom", "Uklanjanje bradavica krioterapijom", "Uklanjanje molluscum contagiosum", "Ekscizija benignih lezija (telo)", "Ekscizija benignih lezija (lice)", "Reparacija ectropiona"],
      },
      estetska: {
        name: "Estetska dermatologija",
        items: ["Multivitaminska mezoterapija", "Mezoterapija kapilicijuma", "Redermalizacija polinukleotidima (po tretmanu)", "Redermalizacija polinukleotidima (4 tretmana)", "Hijaluronski fileri 1 mL", "Botoks lica, 1 regija", "Botoks lica, 2 regije", "Botoks lica, 3 regije", "Botoks kod prekomernog znojenja (dlanovi/tabani)", "Aplikacija botoksa kod prekomernog znojenja", "Hemijski piling salicilnom kiselinom", "Hemijski piling TCA 20%/30%", "Piling tečnim azotom", "Uklanjanje kapilara, lice, manja regija", "Uklanjanje kapilara, lice, veća regija", "PRP tretman"],
      },
      blef: {
        name: "Blefaroplastika",
        items: ["Blefaroplastika (gornji kapci)", "Blefaroplastika (donji kapci)", "Blefaroplastika (oba kapka)"],
      },
      intervencije: {
        name: "Intervencije i biopsija",
        items: ["Biopsija", "Patohistološki pregled", "Punch ekscizija", "Shave ekscizija", "Mala hirurška intervencija", "Velika hirurška intervencija", "Sklerozacija (1 noga)", "Sklerozacija (obe noge)", "Incizija", "Punch biopsija"],
      },
      nokti: {
        name: "Nokti i ostalo",
        items: ["Uklanjanje uraslog nokta", "Ekscizija nokta i nokatnog matriksa", "Uklanjanje klavusa/žulja sa lokalnom anestezijom", "Supkutana/intramuskularna injekcija", "Infuzija", "Intravenska injekcija", "Previjanje rane", "Vađenje krpelja"],
      },
    },
  },
  beauty: {
    h2a: "Jasna cena",
    h2em: "pre nego što pitate.",
    lead: "Hidratacija, tekstura, volumen i korekcija kapaka, posle stručne procene. Izaberite tretman i odmah vidite cenu i prvi slobodan termin.",
    tabsAria: "Tretmani",
    fRadi: "Radi",
    fPrvi: "Prvi termin",
    chooseOpt: "Izaberite opciju",
    cena: "Cena",
    remB: "Podseti me za sledeći tretman",
    remS: "Javljamo se Viberom kad se približi vreme.",
    pick: {
      botoks: "Botoks lica, ",
      redermalizacija: "Redermalizacija, ",
      blef: "Blefaroplastika, ",
      dMid: "30–45 min",
      blefNote: "pre zahvata je obavezan pregled",
    },
    botoks: {
      k: "Botoks",
      h: "Mimične bore, bez operacije.",
      p: "Botoks opušta mišiće koji prave bore na čelu, između obrva i oko očiju. Tretman radi lekar dermatolog, u ordinaciji.",
      f: [
          ["Trajanje", "10–15 min"],
          ["Efekat", "do 3 meseca"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["1 regija", "npr. čelo"],
          ["2 regije", "čelo i između obrva"],
          ["3 regije", "čelo, između obrva, oko očiju"],
          ["Prekomerno znojenje", "dlanovi ili tabani"]
        ],
    },
    fileri: {
      k: "Fileri",
      h: "Volumen i kontura, prirodno.",
      p: "Hijaluronska kiselina vraća volumen usnama i obrazima i ublažava dublje bore.",
      f: [
          ["Količina", "po 1 mL"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["Hijaluronski fileri", "1 mL"]
        ],
    },
    mezoterapija: {
      k: "Mezoterapija",
      h: "Vitamini tamo gde koži trebaju.",
      p: "Mikroinjekcije vitamina i minerala za svežinu kože lica ili jačanje kose.",
      f: [
          ["Za", "lice ili kosu"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["Multivitaminska mezoterapija", "lice"],
          ["Mezoterapija kapilicijuma", "kosa"]
        ],
    },
    piling: {
      k: "Hemijski piling",
      h: "Ujednačen ten, manje fleka.",
      p: "Kontrolisano uklanjanje površinskog sloja kože za ujednačen ten, akne i fleke.",
      f: [
          ["Vrste", "salicilni, TCA, tečni azot"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["Piling salicilnom kiselinom", "blaži"],
          ["Hemijski piling TCA 20%/30%", "dublji"],
          ["Piling tečnim azotom", "lokalno"]
        ],
    },
    prp: {
      k: "PRP",
      h: "Sopstvena plazma za kožu i kosu.",
      p: "Plazma bogata trombocitima, za lice, vrat, dekolte ili kosu, sa ili bez dodatka vitamina i hijaluronske kiseline.",
      f: [
          ["Za", "lice, vrat, dekolte, kosu"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["PRP tretman", "zavisno od regije"]
        ],
    },
    redermalizacija: {
      k: "Redermalizacija",
      h: "Obnova kože iznutra.",
      p: "Polinukleotidi podstiču obnovu i elastičnost kože. Najbolji rezultat daje serija tretmana.",
      f: [
          ["Serija", "4 tretmana"]
        ],
      doc: "Spec. dr Alaaraj",
      o: [
          ["Po tretmanu", "1 tretman"],
          ["Paket", "4 tretmana"]
        ],
    },
    blefaroplastika: {
      k: "Blefaroplastika",
      h: "Odmoran pogled, bez viška kože.",
      p: "Hirurška korekcija gornjih i donjih kapaka. Radi je okuloplastični hirurg, posle pregleda i dogovora o očekivanjima.",
      f: [
          ["Kapci", "gornji, donji ili oba"]
        ],
      doc: "Prim. dr Žikić",
      o: [
          ["Gornji kapci", "blefaroplastika"],
          ["Donji kapci", "blefaroplastika"],
          ["Oba kapka", "gornji i donji"]
        ],
    },
  },
  zdrava: {
    h2a: "Promena na koži?",
    h2em: "Ne odlažite pregled.",
    lead: "Odgovorite na šest pitanja. Ako je potreban pregled, odmah vidite slobodne termine. Bez formulara i bez čekanja na poziv.",
    rows: [
      { h: "Pregled i dermoskopija", p: "Pregled cele kože i mladeža dermoskopom. Preporuka: jednom godišnje." },
      { h: "Pregled profesora", p: "Dermatovenerološki pregled kod Prof. dr Aleksandra Krunića." },
      { h: "Krioterapija", p: "Uklanjanje bradavica i keratoza zamrzavanjem, do 5 promena." },
      { h: "Diskretan pregled", p: "Polno prenosive bolesti, uz punu diskreciju i mogućnost pseudonima." },
    ],
    title: "Test promene na koži",
    done: "Završeno",
    back: "Prethodno pitanje",
    disclaimer: "Test ne zamenjuje pregled, ali vam pomaže da ne odlažete.",
    result: "Rezultat",
    riskHigh: "Preporuka je da zakažete preventivni pregled kod dermatologa.",
    riskLow: "Vaša koža je trenutno u dobrom stanju, ali pratite eventualne promene.",
    riskHighBody: (price: string) => `Promenu treba da pogleda lekar, dermoskopom. Pregled i dermoskopija traju oko 30 minuta i koštaju ${price}.`,
    riskLowBody: "Za kontrolu mladeža najčešće je dovoljno jednom godišnje. Možemo da vas podsetimo.",
    freeSlots: "Prvi slobodni termini",
    photoHint: "Dodajte fotografiju promene (opciono). Lekar je vidi pre pregleda.",
    photoAttached: (name: string) => `${name} · priloženo`,
    otherTime: "Drugi termin",
    retry: "Ponovi test",
    remindBtn: "Podseti me za 12 meseci",
    bookAnyway: "Ipak zakaži pregled",
    noRisk: "bez rizičnih odgovora",
    moreLine: "Pored ovoga: kondilomi, bolesti kose i noktiju, uklanjanje keratoza i fibroma, biopsija sa patohistologijom i kućna poseta.",
    moreLink: "Ceo cenovnik",
    quiz: {
      questions: ["Da li imate novu promenu na koži?", "Da li se ta promena vremenom menja?", "Da li krvari?", "Da li od te promene imate osećaj bola ili svraba?", "Da li ste takve promene imali i ranije?", "Da li neko u porodici ima ili je imao sličnu promenu na koži?"],
      tags: ["nova", "menja se", "krvari", "bol ili svrab", "ranije promene", "porodica"],
      yes: "Da",
      no: "Ne",
    },
  },
  mohs: {
    h2a: "Tumor se uklanja sloj po sloj, dok mikroskop ne potvrdi",
    h2em: "da je čisto.",
    lead: "Mohs hirurgija za bazocelularni i planocelularni karcinom, naročito na licu, nosu, ušima i kapcima. Lekar koji operiše sam pregleda uzorak, pa se zdrava koža čuva, a ožiljak ostaje što manji.",
    caps: [
      ["Sloj 1 · ćelije tumora u kvadrantima II i III", "Lekar ih označava na mapi uzorka."],
      ["Sloj 2 · uklanja se samo kvadrant II", "Ostatak kože ostaje netaknut."],
      ["Sloj 3 · ivice su čiste", "Rana se zatvara istog dana."],
    ],
    ptable: ["Mohs hirurgija, I stadijum tumora", "Svaki sledeći stadijum", "Primarno zatvaranje", "Flap/graft zatvaranje"],
    abroad: "Iz inostranstva? Pišite nam na engleskom, ruskom ili nemačkom.",
    moreLink: "Sve o Mohs hirurgiji",
    mapAria: "Mapa uzorka po kvadrantima",
    drop: {
      q: "Imate nalaz biopsije?",
      ready: "Nalaz je spreman. U prototipu fajl ostaje na vašem uređaju — ništa se ne šalje. Izaberite termin za konsultaciju kod profesora.",
      short: "Prevucite PDF ili sliku ovde.",
      long: "Prevucite PDF ili sliku ovde. Javljamo se sa predlogom termina za konsultaciju kod profesora.",
      pickBtn: "Izaberi termin",
      pickFile: "Izaberi fajl",
    },
    steps: [
        {
          t: "Priprema",
          d: "Lekar obeleži promenu i daje lokalnu anesteziju. Budni ste i bez bola.",
          time: "dolazak",
        },
        {
          t: "Prvi sloj",
          d: "Uklanja se vidljivi deo tumora sa tankim slojem kože oko njega.",
          time: "uklanjanje",
        },
        {
          t: "Mikroskop",
          d: "Uzorak se zamrzava i odmah pregleda u Centru. Vi udobno čekate.",
          time: "analiza",
        },
        {
          t: "Samo gde treba",
          d: "Ako ostane ćelija tumora, uklanja se sloj samo sa tog mesta na mapi.",
          time: "ponavlja se",
        },
        {
          t: "Zatvaranje",
          d: "Rana se zatvara šavom ili rekonstrukcijom. Kontrola po dogovoru.",
          time: "isti dan",
        }
      ],
  },
  knowledge: {
    h2a: "Pitanja koja nam postavljate,",
    h2em: "odgovori lekara.",
    leadA: "Kratki video odgovori sa Instagrama ",
    leadIg: "@cmsd_dr_krunic_beograd",
    leadB: " i tekstovi lekara, povezani sa uslugama.",
    reels: ["Predrasude", "Kako da znate", "Male promene", "PRP"],
    videoAria: (title: string, ep: string) => `Video: ${title} ${ep}`,
    faqTitle: "Česta pitanja",
    answersCount: "32 odgovora",
    faqFirstQ: "Kada je slobodan prvi termin?",
    faqFirstA: (day: string, time: string) => `Trenutno: ${day} u ${time}. Slobodne termine za svaku uslugu i lekara vidite pri zakazivanju i odmah rezervišete.`,
    faqFirstAFallback: "Slobodne termine vidite pri zakazivanju.",
    faq: [
        ["Da li radite subotom?", "Da, od 10 do 14 h. Subotom se mogu dogovoriti pregledi, tretmani, previjanje i primena terapije. Radnim danima radimo od 10 do 20 h."],
        ["Mogu li da koristim privatno zdravstveno osiguranje?", "CMSD sarađuje sa osiguravačima Uniqa, Wiener Städtische, DDOR, Triglav, Milenijum, Globos i Sava. Pre zakazivanja proverite pokriće i odobrenje kod svog osiguravača."],
        ["Kako mogu da platim uslugu?", "Gotovinom, karticama Visa, Mastercard i DinaCard, bankarskim transferom, polisom osiguranja ili uplatom iz inostranstva u EUR ili USD."],
        ["Da li su moguće kućne posete?", "Da. Vrsta usluge, datum i vreme dogovaraju se unapred sa dermatovenerologom. Kućna poseta košta 15.000 RSD."],
        ["Koliko često se planiraju pregledi?", "Godišnji pregled je prilika za redovnu kontrolu kože. Učestalost prilagođavamo vašem riziku, a nove tegobe su razlog za raniju posetu."],
        ["Da li radite biopsiju kože?", "Da. Uzorak se uzima u lokalnoj anesteziji i analizira radi preciznije dijagnoze i izbora terapije."],
        ["Mogu li se akne javiti i posle puberteta?", "Da. Tokom pregleda razmatraju se hormonski faktori, stres, navike i preparati za negu. Ožiljci od akni se takođe mogu tretirati, između ostalog mezoterapijom."],
        ["Može li osoba u pratnji da sačeka u centru?", "Da, na raspolaganju su čekaonica, osveženje i Wi-Fi."],
        ["Postoji li parking u blizini?", "U okolini su uređene parking zone i javna parkirališta ili garaže."]
      ],
    articles: [
        {
          c: "Lepa koža",
          k: "Anti-age",
          t: "5 tretmana za podmlađivanje bez hirurških zahvata",
        },
        {
          c: "Zdrava koža",
          k: "Prevencija",
          t: "Kako izabrati najbolju zaštitnu kremu od Sunca za vaš tip kože",
        },
        {
          c: "Zdrava koža",
          k: "Nega",
          t: "Najbolje navike za negu osetljive kože, preporuka dermatologa",
        }
      ],
  },
  abcde: {
    h2a: "Melanom se otkriva",
    h2em: "na vreme.",
    lead: "Dermoskopski pregled mladeža i praćenje promena služe ranom otkrivanju melanoma. Pravilo ABCDE vam pomaže da znate šta da pokažete lekaru.",
    lensFree: "Dermoskop · uveličanje 2,6×",
    note: "Melanom može biti i manji od 6 mm. Ako primetite novu promenu ili promenu postojećeg mladeža, pokažite je dermatologu.",
    btnQuiz: "Uradite test od 6 pitanja",
    items: [
        {
          l: "A",
          t: "Asimetrija",
          d: "Polovine promene nisu jednake.",
        },
        {
          l: "B",
          t: "Ivice",
          d: "Nepravilne, nazubljene ili nejasne ivice.",
        },
        {
          l: "C",
          t: "Boja",
          d: "Više nijansi u istoj promeni: braon, crna, crvena.",
        },
        {
          l: "D",
          t: "Prečnik",
          d: "Često veći od 6 mm, ali melanom može biti i manji.",
        },
        {
          l: "E",
          t: "Evolucija",
          d: "Promena veličine, oblika ili boje tokom vremena.",
        }
      ],
  },
  // band, reviews, contact, booking, mohsPage, legal, alt + the chrome keys of
  // zdrava/abcde/mohs/beauty/prices/team/knowledge — added with their extraction
  // group commits (A6–A11), lifted byte-for-byte from the live UI at wiring time.
};
export type Sr = typeof sr;
export default sr;
