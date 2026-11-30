import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import UIProvider from "./components/UIProvider";
import Header from "./components/Header";
import Motion from "./components/Motion";

const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin", "latin-ext"], weight: "400", style: ["normal", "italic"] });
const sans = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"] });
const mono = IBM_Plex_Mono({ variable: "--font-plex", subsets: ["latin", "latin-ext"], weight: ["400", "500"] });

export const metadata: Metadata = {
  title: { default: "CMSD – Prof. dr Krunić · Mohs hirurgija i dermatovenerologija, Beograd", template: "%s · CMSD – Prof. dr Krunić" },
  description: "Pregled, dermoskopija i Mohs hirurgija na Vračaru, kod tima koji vodi Prof. dr Aleksandar Krunić. Online zakazivanje, javne cene, 7 osiguravajućih kuća.",
};
export const viewport: Viewport = { themeColor: "#141E4F" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sr" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <UIProvider>
          <Motion />
          <Header />
          <main>{children}</main>
        </UIProvider>
      </body>
    </html>
  );
}
