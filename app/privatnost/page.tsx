import type { Metadata } from "next";
import Content from "./Content";

// meta stays SR: single-URL client-side locale
export const metadata: Metadata = { title: "Privatnost podataka" };

export default function Privatnost() {
  return <Content />;
}
