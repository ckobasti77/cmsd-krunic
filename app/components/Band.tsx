"use client";
import { useRef } from "react";
import { Asterisk } from "@phosphor-icons/react";
import { gsap, useGSAP } from "@/lib/gsap";

const ITEMS: [string, string][] = [
  ["American Board of Dermatology", "Mohs hirurgija"],
  ["ICDP", "dermatopatologija"],
  ["Northwestern University", "Chicago"],
  ["American College", "of Mohs Surgery"],
  ["3.804+", "pacijenata od 2024."],
  ["7 osiguravajućih", "kuća"],
];

export default function Band() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const track = root.current!.querySelector<HTMLElement>(".band-track")!;
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(track, { x: 0 }, {
        x: () => -(track.scrollWidth - window.innerWidth) * 0.55, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true },
      });
    });
  }, { scope: root });
  return (
    <div ref={root} className="band" aria-label="Sertifikati i činjenice">
      <div className="band-track">
        {[...ITEMS, ...ITEMS].map(([a, b], i) => (
          <span key={i} className="band-item" aria-hidden={i >= ITEMS.length}>{a} <i>{b}</i> <Asterisk size={26} weight="bold" /></span>
        ))}
      </div>
    </div>
  );
}
