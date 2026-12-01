import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono, Instrument_Serif, PT_Sans, PT_Serif, Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import UIProvider from "./components/UIProvider";
import Header from "./components/Header";
import LangView from "./components/LangView";
import Motion from "./components/Motion";
import TextRevealGlobal from "@/lib/textReveal";
import { TEXT_REVEAL_CSS, TEXT_REVEAL_NOSCRIPT_CSS } from "@/constants/textRevealConfig";
import { CLINIC } from "@/lib/data";

const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin", "latin-ext"], weight: "400", style: ["normal", "italic"] });
const sans = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"] });
const mono = IBM_Plex_Mono({ variable: "--font-plex", subsets: ["latin", "latin-ext", "cyrillic"], weight: ["400", "500"] });
// RU display/body fallback pair — Instrument Serif and Hanken Grotesk have NO cyrillic subset (verified against Google Fonts).
const ptserif = PT_Serif({ variable: "--font-pt-serif", subsets: ["cyrillic", "latin"], weight: ["400"], style: ["normal", "italic"] });
const ptsans = PT_Sans({ variable: "--font-pt-sans", subsets: ["cyrillic", "latin"], weight: ["400", "700"] });
// Arabic pair: Amiri carries the display role, IBM Plex Sans Arabic the body + .mono label role.
const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-amiri", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex-arabic", display: "swap" });

// TODO(owner): confirm the canonical production domain before launch (also used in robots.ts/sitemap.ts).
const SITE_URL = "https://www.cmsd.rs";
const SITE_TITLE = "CMSD – Prof. dr Krunić · Mohs hirurgija i dermatovenerologija, Beograd";
const SITE_DESCRIPTION = "Pregled, dermoskopija i Mohs hirurgija na Vračaru, kod tima koji vodi Prof. dr Aleksandar Krunić. Online zakazivanje, javne cene, 7 osiguravajućih kuća.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s · CMSD – Prof. dr Krunić" },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website", locale: "sr_RS", url: SITE_URL, siteName: "CMSD Krunić",
    title: SITE_TITLE, description: SITE_DESCRIPTION,
    images: [{ url: "/img/hero_microscope.jpg", width: 1600, height: 1038, alt: "Prof. dr Krunić analizira uzorak pod mikroskopom" }],
  },
  twitter: {
    card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION,
    images: ["/img/hero_microscope.jpg"],
  },
};
export const viewport: Viewport = { themeColor: "#141E4F" };

// TODO(owner): keep in sync with GOOGLE_REVIEWS_URL in app/components/Reviews.tsx once the real URL exists.
const GOOGLE_REVIEWS_URL = "#";
// No aggregateRating on purpose: the displayed reviews are a curated selection, not a sampled rating.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "medicalSpecialty": "Dermatology",
  "name": "CMSD Krunić",
  "alternateName": `${CLINIC.name} — ${CLINIC.long}`,
  "url": SITE_URL,
  "image": `${SITE_URL}/img/hero_microscope.jpg`,
  "description": SITE_DESCRIPTION,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": CLINIC.address,
    "addressLocality": "Beograd",
    "addressRegion": "Beograd",
    "postalCode": "11111",
    "addressCountry": "RS",
  },
  // Same numbers as the tel: links in Contact.tsx, derived from CLINIC so they can never drift.
  "telephone": `+381${CLINIC.phoneMobile.replace(/\D/g, "")}`,
  "openingHours": ["Mo-Fr 10:00-20:00", "Sa 10:00-14:00"],
  "sameAs": [GOOGLE_REVIEWS_URL],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sr" dir="ltr" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable} ${ptserif.variable} ${ptsans.variable} ${amiri.variable} ${plexArabic.variable}`}>
      <head>
        {/* No-flash RTL bootstrap: restore dir/lang from localStorage before first paint.
            Only the ar branch is needed — every other value keeps the SSR dir="ltr". */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var l=localStorage.getItem('cmsd:lang');if(l==='ar'){document.documentElement.dir='rtl';document.documentElement.lang='ar';}}catch(e){}`,
          }}
        />
        {/* Text-reveal hiding CSS (compiled from constants/textRevealConfig.ts):
            copy is opacity:0 before first paint; media-gated for reduced motion;
            elements carrying [data-reveal-state] are always visible; the
            noscript block below makes everything visible without JS. */}
        <style id="text-reveal-css" dangerouslySetInnerHTML={{ __html: TEXT_REVEAL_CSS }} />
        <noscript><style dangerouslySetInnerHTML={{ __html: TEXT_REVEAL_NOSCRIPT_CSS }} /></noscript>
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <UIProvider>
          <Motion />
          <Header />
          <main><LangView>{children}</LangView></main>
          <TextRevealGlobal />
        </UIProvider>
      </body>
    </html>
  );
}
