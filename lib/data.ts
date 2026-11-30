export type DocKey = "ak" | "ma" | "md" | "zz";
export type Price = number | [number, number] | null;

export const CLINIC = {
  name: "CMSD – Prof. dr Krunić",
  long: "Centar za Mohs hirurgiju i dermatovenerologiju",
  address: "Požarevačka 32",
  area: "11111 Beograd (Vračar)",
  founded: "leto 2024.",
  phoneMobile: "064 133 01 50",
  phoneLand: "011 7644 179",
  email: "info@cmsd-krunic.com",
  hours: "Pon–pet 10–20 · Sub 10–14",
  lat: 44.8003502,
  lng: 20.4823281,
  insurers: ["Uniqa", "Wiener Städtische", "DDOR", "Triglav", "Milenijum", "Globos", "Sava"],
};

export const DOCS: Record<DocKey, { n: string; short: string; r: string; img: string }> = {
  ak: { n: "Prof. dr Aleksandar Krunić", short: "Prof. dr Krunić", r: "Osnivač centra · dermatovenerologija · Mohs mikrografska hirurgija", img: "/img/krunic_portrait.webp" },
  ma: { n: "Spec. dr med. Mohammed Alaaraj", short: "Dr Alaaraj", r: "Dermatovenerolog", img: "/img/alaaraj_p.webp" },
  md: { n: "Dr Marko Demenj", short: "Dr Demenj", r: "Specijalista dermatovenerologije", img: "/img/demenj_p.webp" },
  zz: { n: "Prim. mr sci. med. Zoran Žikić", short: "Prim. dr Žikić", r: "Oftalmolog · okuloplastični i rekonstruktivni hirurg", img: "/img/zikic_p.webp" },
};

export type Service = { g: string; n: string; p: Price; d: string; docs: DocKey[]; note?: string; pseudo?: boolean };

export const SERVICES: Record<string, Service> = {
  dermo: { g: "Pregledi", n: "Pregled i dermoskopija", p: 9000, d: "30 min", docs: ["ma", "md", "ak"] },
  spec: { g: "Pregledi", n: "Specijalistički dermatovenerološki pregled", p: 7000, d: "30 min", docs: ["ma", "md"] },
  prof: { g: "Pregledi", n: "Dermatovenerološki pregled profesora", p: 10000, d: "40 min", docs: ["ak"] },
  krio: { g: "Pregledi", n: "Krioterapija (do 5 lezija)", p: 4800, d: "15 min", docs: ["ma", "md"] },
  diskretno: { g: "Diskretno", n: "Pregled za polno prenosive bolesti", p: 7000, d: "30 min", docs: ["ma", "md"], pseudo: true },
  mohs: { g: "Mohs hirurgija", n: "Konsultacija za Mohs hirurgiju", p: 10000, d: "40 min", docs: ["ak"], note: "po ceni pregleda profesora" },
  botox2: { g: "Lepa koža", n: "Botoks lica, 2 regije", p: 29400, d: "15 min", docs: ["ma"] },
  filer: { g: "Lepa koža", n: "Hijaluronski fileri 1 mL", p: 29000, d: "30 min", docs: ["ma"] },
  piling: { g: "Lepa koža", n: "Hemijski piling TCA 20%/30%", p: 14800, d: "30 min", docs: ["ma"] },
  blefg: { g: "Kapci", n: "Blefaroplastika (gornji kapci)", p: 130000, d: "po dogovoru", docs: ["zz"] },
  blef: { g: "Kapci", n: "Konsultacija za blefaroplastiku", p: null, d: "30 min", docs: ["zz"], note: "cenu potvrđujemo telefonom" },
};

export const PRICES: Record<string, [string, Price][]> = {
  "Mohs hirurgija": [["Mohs hirurgija, I stadijum tumora", 60000], ["Svaki sledeći stadijum tumora", 25000], ["Cena po bloku", 8000], ["Primarno zatvaranje", 48000], ["Flap/graft zatvaranje", 107000], ["Ekscizija BCC/SCC", 33000], ["Ekscizija BCC/SCC sa flap/graft zatvaranjem", 69000]],
  Pregledi: [["Specijalistički dermatovenerološki pregled", 7000], ["Kontrolni specijalistički pregled", 5000], ["Dermoskopija", 6000], ["Pregled i dermoskopija", 9000], ["Dermatovenerološki pregled profesora", 10000], ["Kontrolni pregled profesora", 7000], ["Kućna poseta", 15000]],
  "Benigne promene": [["Aplikacija kenaloga intraleziono", [5300, 12000]], ["Infiltracija lezije bleomicinom", 12300], ["Krioterapija (do 5 lezija)", 4800], ["Krioterapija (10 i više lezija)", 8200], ["Uklanjanje keratoza radiotalasima do 0,5 cm", 2300], ["Uklanjanje keratoza radiotalasima 0,5–1 cm", 3600], ["Uklanjanje keratoza radiotalasima preko 1 cm", 4800], ["Uklanjanje mekih fibroma (po regiji)", 6000], ["Uklanjanje kondiloma (anogenitalna regija)", 17600], ["Anoskopija", 7500], ["Terapija podofilinom", 6100], ["Uklanjanje bradavica krioterapijom", 6200], ["Uklanjanje molluscum contagiosum", 6200], ["Ekscizija benignih lezija (telo)", 16000], ["Ekscizija benignih lezija (lice)", 24000], ["Reparacija ectropiona", 36000]],
  "Estetska dermatologija": [["Multivitaminska mezoterapija", [6300, 7000]], ["Mezoterapija kapilicijuma", 8200], ["Redermalizacija polinukleotidima (po tretmanu)", 23900], ["Redermalizacija polinukleotidima (4 tretmana)", 84600], ["Hijaluronski fileri 1 mL", 29000], ["Botoks lica, 1 regija", 17700], ["Botoks lica, 2 regije", 29400], ["Botoks lica, 3 regije", 35300], ["Botoks kod prekomernog znojenja (dlanovi/tabani)", 40000], ["Aplikacija botoksa kod prekomernog znojenja", 36000], ["Hemijski piling salicilnom kiselinom", 5800], ["Hemijski piling TCA 20%/30%", 14800], ["Piling tečnim azotom", 2600], ["Uklanjanje kapilara, lice, manja regija", 6000], ["Uklanjanje kapilara, lice, veća regija", 8000], ["PRP tretman", [15000, 35000]]],
  Blefaroplastika: [["Blefaroplastika (gornji kapci)", 130000], ["Blefaroplastika (donji kapci)", 200000], ["Blefaroplastika (oba kapka)", 300000]],
  "Intervencije i biopsija": [["Biopsija", 7900], ["Patohistološki pregled", 3600], ["Punch ekscizija", 18450], ["Shave ekscizija", 12300], ["Mala hirurška intervencija", 36000], ["Velika hirurška intervencija", 63000], ["Sklerozacija (1 noga)", 24600], ["Sklerozacija (obe noge)", 36900], ["Incizija", 6000], ["Punch biopsija", 8400]],
  "Nokti i ostalo": [["Uklanjanje uraslog nokta", 11200], ["Ekscizija nokta i nokatnog matriksa", 22000], ["Uklanjanje klavusa/žulja sa lokalnom anestezijom", 8400], ["Supkutana/intramuskularna injekcija", 1000], ["Infuzija", 3500], ["Intravenska injekcija", 2000], ["Previjanje rane", 2400], ["Vađenje krpelja", 6000]],
};

export const BEAUTY = [
  { k: "Botoks", img: "/img/b_botox.webp", doc: "Spec. dr Alaaraj", h: "Mimične bore, bez operacije.", p: "Botoks opušta mišiće koji prave bore na čelu, između obrva i oko očiju. Tretman radi lekar dermatolog, u ordinaciji.", f: [["Trajanje", "10–15 min"], ["Efekat", "do 3 meseca"]] as [string, string][], zones: [0, 1, 2],
    o: [["1 regija", "npr. čelo", 17700], ["2 regije", "čelo i između obrva", 29400], ["3 regije", "čelo, između obrva, oko očiju", 35300], ["Prekomerno znojenje", "dlanovi ili tabani", 40000]] as [string, string, Price][] },
  { k: "Fileri", img: "/img/b_antiage.webp", doc: "Spec. dr Alaaraj", h: "Volumen i kontura, prirodno.", p: "Hijaluronska kiselina vraća volumen usnama i obrazima i ublažava dublje bore.", f: [["Količina", "po 1 mL"]] as [string, string][], zones: [3, 4],
    o: [["Hijaluronski fileri", "1 mL", 29000]] as [string, string, Price][] },
  { k: "Mezoterapija", img: "/img/b_meso.webp", doc: "Spec. dr Alaaraj", h: "Vitamini tamo gde koži trebaju.", p: "Mikroinjekcije vitamina i minerala za svežinu kože lica ili jačanje kose.", f: [["Za", "lice ili kosu"]] as [string, string][], zones: [0, 3],
    o: [["Multivitaminska mezoterapija", "lice", [6300, 7000]], ["Mezoterapija kapilicijuma", "kosa", 8200]] as [string, string, Price][] },
  { k: "Hemijski piling", img: "/img/b_peel.webp", doc: "Spec. dr Alaaraj", h: "Ujednačen ten, manje fleka.", p: "Kontrolisano uklanjanje površinskog sloja kože za ujednačen ten, akne i fleke.", f: [["Vrste", "salicilni, TCA, tečni azot"]] as [string, string][], zones: [0, 3, 4],
    o: [["Piling salicilnom kiselinom", "blaži", 5800], ["Hemijski piling TCA 20%/30%", "dublji", 14800], ["Piling tečnim azotom", "lokalno", 2600]] as [string, string, Price][] },
  { k: "PRP", img: "/img/b_device.webp", doc: "Spec. dr Alaaraj", h: "Sopstvena plazma za kožu i kosu.", p: "Plazma bogata trombocitima, za lice, vrat, dekolte ili kosu, sa ili bez dodatka vitamina i hijaluronske kiseline.", f: [["Za", "lice, vrat, dekolte, kosu"]] as [string, string][], zones: [0, 3],
    o: [["PRP tretman", "zavisno od regije", [15000, 35000]]] as [string, string, Price][] },
  { k: "Redermalizacija", img: "/img/blog_podmladjivanje.webp", doc: "Spec. dr Alaaraj", h: "Obnova kože iznutra.", p: "Polinukleotidi podstiču obnovu i elastičnost kože. Najbolji rezultat daje serija tretmana.", f: [["Serija", "4 tretmana"]] as [string, string][], zones: [2, 3],
    o: [["Po tretmanu", "1 tretman", 23900], ["Paket", "4 tretmana", 84600]] as [string, string, Price][] },
  { k: "Blefaroplastika", img: "/img/b_eyelids.webp", doc: "Prim. dr Žikić", h: "Odmoran pogled, bez viška kože.", p: "Hirurška korekcija gornjih i donjih kapaka. Radi je okuloplastični hirurg, posle pregleda i dogovora o očekivanjima.", f: [["Kapci", "gornji, donji ili oba"]] as [string, string][], zones: [2],
    o: [["Gornji kapci", "blefaroplastika", 130000], ["Donji kapci", "blefaroplastika", 200000], ["Oba kapka", "gornji i donji", 300000]] as [string, string, Price][] },
];

export const QUIZ = [
  "Da li imate novu promenu na koži?",
  "Da li se ta promena vremenom menja?",
  "Da li krvari?",
  "Da li od te promene imate osećaj bola ili svraba?",
  "Da li ste takve promene imali i ranije?",
  "Da li neko u porodici ima ili je imao sličnu promenu na koži?",
];
export const QUIZ_TAGS = ["nova", "menja se", "krvari", "bol ili svrab", "ranije promene", "porodica"];

export const MOHS_STEPS = [
  { t: "Priprema", d: "Lekar obeleži promenu i daje lokalnu anesteziju. Budni ste i bez bola.", time: "dolazak" },
  { t: "Prvi sloj", d: "Uklanja se vidljivi deo tumora sa tankim slojem kože oko njega.", time: "uklanjanje" },
  { t: "Mikroskop", d: "Uzorak se zamrzava i odmah pregleda u Centru. Vi udobno čekate.", time: "analiza" },
  { t: "Samo gde treba", d: "Ako ostane ćelija tumora, uklanja se sloj samo sa tog mesta na mapi.", time: "ponavlja se" },
  { t: "Zatvaranje", d: "Rana se zatvara šavom ili rekonstrukcijom. Kontrola po dogovoru.", time: "isti dan" },
];

export const FAQ: [string, string][] = [
  ["Da li radite subotom?", "Da, od 10 do 14 h. Subotom se mogu dogovoriti pregledi, tretmani, previjanje i primena terapije. Radnim danima radimo od 10 do 20 h."],
  ["Mogu li da koristim privatno zdravstveno osiguranje?", "CMSD sarađuje sa osiguravačima Uniqa, Wiener Städtische, DDOR, Triglav, Milenijum, Globos i Sava. Pre zakazivanja proverite pokriće i odobrenje kod svog osiguravača."],
  ["Kako mogu da platim uslugu?", "Gotovinom, karticama Visa, Mastercard i DinaCard, bankarskim transferom, polisom osiguranja ili uplatom iz inostranstva u EUR ili USD."],
  ["Da li su moguće kućne posete?", "Da. Vrsta usluge, datum i vreme dogovaraju se unapred sa dermatovenerologom. Kućna poseta košta 15.000 RSD."],
  ["Koliko često se planiraju pregledi?", "Godišnji pregled je prilika za redovnu kontrolu kože. Učestalost prilagođavamo vašem riziku, a nove tegobe su razlog za raniju posetu."],
  ["Da li radite biopsiju kože?", "Da. Uzorak se uzima u lokalnoj anesteziji i analizira radi preciznije dijagnoze i izbora terapije."],
  ["Mogu li se akne javiti i posle puberteta?", "Da. Tokom pregleda razmatraju se hormonski faktori, stres, navike i preparati za negu. Ožiljci od akni se takođe mogu tretirati, između ostalog mezoterapijom."],
  ["Može li osoba u pratnji da sačeka u centru?", "Da, na raspolaganju su čekaonica, osveženje i Wi-Fi."],
  ["Postoji li parking u blizini?", "U okolini su uređene parking zone i javna parkirališta ili garaže."],
];

export const REVIEWS: [string, string][] = [
  ["Dr Krunić i dr Mohamed krajnje profesionalni, osoblje ljubazno i pristupačno! Sve pohvale i svaka preporuka!", "Ljubica Pavlović"],
  ["Fantastično iskustvo! Sve preporuke za dr Al-Aaraj Mohammed! Stručnost, posvećenost i rešenje problema, u prijatnoj atmosferi!", "Bojana Lutovac"],
  ["Imao sam godinama vrlo neprijatne probleme sa kožnim ekcemom. Sve je rešeno i izlečeno u kratkom periodu na moje veliko zadovoljstvo.", "Danilo Radulj"],
  ["Imala sam nepravilnosti na gornjoj usni. Otišla sam na konsultaciju kod dr Krunića i u dogovoru sa njim filerima korigovala nepravilnosti. Sve preporuke.", "Zorica Disić"],
  ["U kratkom roku izvedena je mini operacija tako da je ožiljak ostao nevidljiv. Preporuka.", "Saša Stanković"],
  ["Vrlo profesionalan pristup i ljubazno osoblje, sve preporuke.", "Lea Molnar"],
  ["Doktor je detaljno objasnio o čemu se radi. Sve pohvale! Preporuka.", "Matej Miković"],
  ["Dočekali su me jako ljubazni ljudi, i jako sam zadovoljan kako terapija trenutno deluje.", "Cvetan Janković"],
  ["Otišla sam doktoru, sve mi je jasno objašnjeno i dat odgovarajući lek. Topla preporuka!", "Emilija Šarčević"],
  ["Divni zaposleni, sve preporuke.", "Stefan Milenković"],
];

export const ABCDE: { l: string; t: string; d: string; m: number }[] = [
  { l: "A", t: "Asimetrija", d: "Polovine promene nisu jednake.", m: 0 },
  { l: "B", t: "Ivice", d: "Nepravilne, nazubljene ili nejasne ivice.", m: 1 },
  { l: "C", t: "Boja", d: "Više nijansi u istoj promeni: braon, crna, crvena.", m: 2 },
  { l: "D", t: "Prečnik", d: "Često veći od 6 mm, ali melanom može biti i manji.", m: 3 },
  { l: "E", t: "Evolucija", d: "Promena veličine, oblika ili boje tokom vremena.", m: 4 },
];
export const MOLES: [number, number][] = [[68.6, 54.9], [76.9, 53.1], [10.3, 63.7], [24.8, 70.4], [14.2, 71.0]];

export const ARTICLES: { t: string; c: string; img: string; k: string }[] = [
  { t: "5 tretmana za podmlađivanje bez hirurških zahvata", c: "Lepa koža", img: "/img/blog_podmladjivanje.webp", k: "Anti-age" },
  { t: "Kako izabrati najbolju zaštitnu kremu od Sunca za vaš tip kože", c: "Zdrava koža", img: "/img/blog_spf.webp", k: "Prevencija" },
  { t: "Najbolje navike za negu osetljive kože, preporuka dermatologa", c: "Zdrava koža", img: "/img/blog_navike.webp", k: "Nega" },
];

export const fmt = (p: Price, from = false) =>
  p == null ? "na upit" : Array.isArray(p) ? `${from ? "od " : ""}${p[0].toLocaleString("de-DE")}${from ? "" : "–" + p[1].toLocaleString("de-DE")} RSD` : `${p.toLocaleString("de-DE")} RSD`;
