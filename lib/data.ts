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
  lat: 44.8003502,
  lng: 20.4823281,
  insurers: ["Uniqa", "Wiener Städtische", "DDOR", "Triglav", "Milenijum", "Globos", "Sava"],
};

export const DOCS: Record<DocKey, { img: string }> = {
  ak: { img: "/img/krunic_portrait.webp" },
  ma: { img: "/img/alaaraj_p.webp" },
  md: { img: "/img/demenj_p.webp" },
  zz: { img: "/img/zikic_p.webp" },
};

// runtime shape of a bookable service after copy+meta composition (BookingSheet tickets, book() payloads)
export type Service = { g: string; n: string; p: Price; d: string; docs: DocKey[]; note?: string; pseudo?: boolean };

export type SvcKey = "dermo" | "spec" | "prof" | "krio" | "diskretno" | "mohs" | "botox2" | "filer" | "piling" | "blefg" | "blef";
export const SVC_KEYS: SvcKey[] = ["dermo", "spec", "prof", "krio", "diskretno", "mohs", "botox2", "filer", "piling", "blefg", "blef"];
export const SERVICE_META: Record<SvcKey, { p: Price; docs: DocKey[]; pseudo?: boolean }> = {
  dermo: { p: 9000, docs: ["ma", "md", "ak"] },
  spec: { p: 7000, docs: ["ma", "md"] },
  prof: { p: 10000, docs: ["ak"] },
  krio: { p: 4800, docs: ["ma", "md"] },
  diskretno: { p: 7000, docs: ["ma", "md"], pseudo: true },
  mohs: { p: 10000, docs: ["ak"] },
  botox2: { p: 29400, docs: ["ma"] },
  filer: { p: 29000, docs: ["ma"] },
  piling: { p: 14800, docs: ["ma"] },
  blefg: { p: 130000, docs: ["zz"] },
  blef: { p: null, docs: ["zz"] },
};

export type CatKey = "mohs" | "pregledi" | "benigne" | "estetska" | "blef" | "intervencije" | "nokti";
export const CAT_KEYS: CatKey[] = ["mohs", "pregledi", "benigne", "estetska", "blef", "intervencije", "nokti"];
export const PRICE_META: Record<CatKey, Price[]> = {
  mohs: [60000, 25000, 8000, 48000, 107000, 33000, 69000],
  pregledi: [7000, 5000, 6000, 9000, 10000, 7000, 15000],
  benigne: [[5300, 12000], 12300, 4800, 8200, 2300, 3600, 4800, 6000, 17600, 7500, 6100, 6200, 6200, 16000, 24000, 36000],
  estetska: [[6300, 7000], 8200, 23900, 84600, 29000, 17700, 29400, 35300, 40000, 36000, 5800, 14800, 2600, 6000, 8000, [15000, 35000]],
  blef: [130000, 200000, 300000],
  intervencije: [7900, 3600, 18450, 12300, 36000, 63000, 24600, 36900, 6000, 8400],
  nokti: [11200, 22000, 8400, 1000, 3500, 2000, 2400, 6000],
};

export type BeautyKey = "botoks" | "fileri" | "mezoterapija" | "piling" | "prp" | "redermalizacija" | "blefaroplastika";
export const BEAUTY_KEYS: BeautyKey[] = ["botoks", "fileri", "mezoterapija", "piling", "prp", "redermalizacija", "blefaroplastika"];
// order = display order; zipped by index with L.beauty[BEAUTY_KEYS[i]]
export const BEAUTY_META: { img: string; zones: number[]; o: Price[] }[] = [
  { img: "/img/b_botox.webp", zones: [0, 1, 2], o: [17700, 29400, 35300, 40000] },
  { img: "/img/b_antiage.webp", zones: [3, 4], o: [29000] },
  { img: "/img/b_meso.webp", zones: [0, 3], o: [[6300, 7000], 8200] },
  { img: "/img/b_peel.webp", zones: [0, 3, 4], o: [5800, 14800, 2600] },
  { img: "/img/b_device.webp", zones: [0, 3], o: [[15000, 35000]] },
  { img: "/img/blog_podmladjivanje.webp", zones: [2, 3], o: [23900, 84600] },
  { img: "/img/b_eyelids.webp", zones: [2], o: [130000, 200000, 300000] },
];

// mole marker positions: [x%, y%] — zipped with L.abcde.items by the `m` index below
export const ABCDE_META = [0, 1, 2, 3, 4];
export const MOLES: [number, number][] = [[68.6, 54.9], [76.9, 53.1], [10.3, 63.7], [24.8, 70.4], [14.2, 71.0]];

// zipped by index with L.knowledge.articles
export const ARTICLES_META: { img: string }[] = [
  { img: "/img/blog_podmladjivanje.webp" },
  { img: "/img/blog_spf.webp" },
  { img: "/img/blog_navike.webp" },
];

export const REVIEWS: [string, string][] = [
  ["Dr Krunić i dr Mohamed krajnje profesionalni, osoblje ljubazno i pristupačno! Sve pohvale i svaka preporuka!", "Ljubica Pavlović"], // REVIEWS
  ["Fantastično iskustvo! Sve preporuke za dr Al-Aaraj Mohammed! Stručnost, posvećenost i rešenje problema, u prijatnoj atmosferi!", "Bojana Lutovac"], // REVIEWS
  ["Imao sam godinama vrlo neprijatne probleme sa kožnim ekcemom. Sve je rešeno i izlečeno u kratkom periodu na moje veliko zadovoljstvo.", "Danilo Radulj"], // REVIEWS
  ["Imala sam nepravilnosti na gornjoj usni. Otišla sam na konsultaciju kod dr Krunića i u dogovoru sa njim filerima korigovala nepravilnosti. Sve preporuke.", "Zorica Disić"], // REVIEWS
  ["U kratkom roku izvedena je mini operacija tako da je ožiljak ostao nevidljiv. Preporuka.", "Saša Stanković"], // REVIEWS
  ["Vrlo profesionalan pristup i ljubazno osoblje, sve preporuke.", "Lea Molnar"], // REVIEWS
  ["Doktor je detaljno objasnio o čemu se radi. Sve pohvale! Preporuka.", "Matej Miković"], // REVIEWS
  ["Dočekali su me jako ljubazni ljudi, i jako sam zadovoljan kako terapija trenutno deluje.", "Cvetan Janković"], // REVIEWS
  ["Otišla sam doktoru, sve mi je jasno objašnjeno i dat odgovarajući lek. Topla preporuka!", "Emilija Šarčević"], // REVIEWS
  ["Divni zaposleni, sve preporuke.", "Stefan Milenković"], // REVIEWS
];