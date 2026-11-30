"use client";
import { useRef } from "react";
import { GoogleLogo, Star } from "@phosphor-icons/react";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { REVIEWS } from "@/lib/data";

function Card({ q, n }: { q: string; n: string }) {
  return (
    <figure className="rv">
      <div className="st" aria-label="5 od 5 zvezdica">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={15} weight="fill" />)}</div>
      <blockquote>{q}</blockquote>
      <figcaption><span className="av" aria-hidden>{n.split(" ").map((w) => w[0]).join("")}</span><span><b>{n}</b><small>Google recenzija</small></span></figcaption>
    </figure>
  );
}

export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  const a = REVIEWS.slice(0, 5), b = REVIEWS.slice(5);

  useGSAP(() => {
    const split = SplitText.create("#utisci .h2", { type: "lines", mask: "lines" });
    gsap.from(split.lines, { yPercent: 100, stagger: 0.08, duration: 1.2, scrollTrigger: { trigger: "#utisci", start: "top 78%" } });
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const offs: (() => void)[] = [];
      gsap.utils.toArray<HTMLElement>(".rv-track").forEach((row, i) => {
        const w = row.scrollWidth / 2;
        const tw = gsap.fromTo(row, { x: i ? -w : 0 }, { x: i ? 0 : -w, duration: 60 + i * 12, ease: "none", repeat: -1 });
        let hold = false;
        const on = () => { hold = true; gsap.to(tw, { timeScale: 0, duration: 0.6, overwrite: true }); };
        const off = () => { hold = false; gsap.to(tw, { timeScale: 1, duration: 0.6, overwrite: true }); };
        row.addEventListener("mouseenter", on); row.addEventListener("mouseleave", off);
        row.addEventListener("focusin", on); row.addEventListener("focusout", off);
        offs.push(() => { row.removeEventListener("mouseenter", on); row.removeEventListener("mouseleave", off); row.removeEventListener("focusin", on); row.removeEventListener("focusout", off); });
        // scroll velocity briefly speeds the marquee up
        ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onUpdate: (self) => {
          if (hold) return;
          const v = Math.min(Math.abs(self.getVelocity()) / 350, 5);
          gsap.to(tw, { timeScale: 1 + v, duration: 0.2, overwrite: true, onComplete: () => { if (!hold) gsap.to(tw, { timeScale: 1, duration: 1.4 }); } });
        } });
      });
      return () => offs.forEach((f) => f());
    });
    return () => split.revert();
  }, { scope: root });

  return (
    <section ref={root} id="utisci" className="sec" aria-labelledby="utisci-h">
      <div className="wrap">
        <div className="sh">
          <h2 id="utisci-h" className="h h2">Šta kažu <em>naši pacijenti.</em></h2>
          <div className="rv-sum">
            <div className="rv-score"><GoogleLogo size={30} weight="bold" /><span className="serif num">5,0</span><span className="st">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={18} weight="fill" />)}</span></div>
            <p className="lead">Odabrane Google recenzije sa pet zvezdica, iz istog izbora koji Centar prikazuje na svom sajtu. Zaustavite traku mišem da pročitate.</p>
          </div>
        </div>
      </div>
      <div className="rv-rows">
        {[a, b].map((list, i) => (
          <div key={i} className="rv-row"><div className="rv-track">{[...list, ...list, ...list, ...list].map(([q, n], k) => <Card key={k} q={q} n={n} />)}</div></div>
        ))}
      </div>
    </section>
  );
}
