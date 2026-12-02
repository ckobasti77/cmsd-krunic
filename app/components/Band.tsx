"use client";
import { useRef } from "react";
import { Asterisk } from "@phosphor-icons/react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useUI } from "./UIProvider";
import { t } from "@/lib/i18n";

export default function Band() {
  const root = useRef<HTMLDivElement>(null);
  const { lang } = useUI();
  const L = t(lang);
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
    <div ref={root} className="band" aria-label={L.band.aria}>
      {/* text-reveal opted OUT: continuous marquee, decorative (skipSelector .band) */}
      <div className="band-track">
        {[...L.band.items, ...L.band.items].map(([a, b], i) => (
          <span key={i} className="band-item" aria-hidden={i >= L.band.items.length}>{a} <i>{b}</i> <Asterisk size={26} weight="bold" /></span>
        ))}
      </div>
    </div>
  );
}
