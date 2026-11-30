import type { Metadata } from "next";
import MohsPage from "./MohsPage";
import Contact from "../components/Contact";

export const metadata: Metadata = {
  title: "Mohs hirurgija",
  description: "Mohs mikrografska hirurgija u Beogradu: tumor se uklanja sloj po sloj, analiza istog dana u Centru. Cene, tok dana i slanje nalaza biopsije.",
};

export default function Page() {
  return (
    <>
      <MohsPage />
      <Contact />
    </>
  );
}
