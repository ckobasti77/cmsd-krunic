"use client";
import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { CLINIC } from "@/lib/data";
import { useUI } from "./UIProvider";
import { t } from "@/lib/i18n";

/** Real vector map (OpenStreetMap data via OpenFreeMap, no API key) recoloured into the site's navy palette. */
export default function ClinicMap() {
  const el = useRef<HTMLDivElement>(null);
  const { lang } = useUI();
  const L = t(lang);
  useEffect(() => {
    let map: import("maplibre-gl").Map | undefined;
    let io: IntersectionObserver | undefined;
    let dead = false;
    (async () => {
      const ml = await import("maplibre-gl");
      // Turbopack does not bundle MapLibre's module worker, so it is served from /public.
      ml.setWorkerUrl(new URL("/maplibre/maplibre-gl-worker.mjs", window.location.origin).href);
      if (dead || !el.current) return;
      const mp = new ml.Map({
        container: el.current,
        style: "https://tiles.openfreemap.org/styles/positron",
        center: [CLINIC.lng, CLINIC.lat], zoom: 12.4, pitch: 0, bearing: 0,
        attributionControl: { compact: true }, cooperativeGestures: true,
      });
      map = mp;
      mp.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");
      mp.on("style.load", () => {
        const m = mp;
        for (const l of m.getStyle().layers ?? []) {
          const id = l.id;
          try {
            if (l.type === "background") m.setPaintProperty(id, "background-color", "#17204d");
            else if (l.type === "fill") {
              const c = /water/.test(id) ? "#24357a" : /building/.test(id) ? "#26326c" : /park|landcover|wood|grass/.test(id) ? "#1b2a5a" : "#1a2452";
              m.setPaintProperty(id, "fill-color", c);
              if (/building/.test(id)) m.setPaintProperty(id, "fill-opacity", 0.9);
            } else if (l.type === "line") {
              const major = /motorway|trunk|primary|secondary/.test(id);
              m.setPaintProperty(id, "line-color", /water|river/.test(id) ? "#2a3d86" : /boundary/.test(id) ? "#3a4790" : major ? "#3a4a96" : "#2c3a7a");
            } else if (l.type === "symbol") {
              if (m.getLayoutProperty(id, "text-field") !== undefined) {
                m.setPaintProperty(id, "text-color", "#b8bfe0");
                m.setPaintProperty(id, "text-halo-color", "#141e4f");
                m.setPaintProperty(id, "text-halo-width", 1.2);
              }
              if (/poi/.test(id)) m.setLayoutProperty(id, "visibility", "none");
            }
          } catch { /* layer without that property */ }
        }
      });
      const pin = document.createElement("div");
      pin.className = "pin"; pin.innerHTML = "<span></span>"; pin.setAttribute("aria-label", L.common.mapPin);
      new ml.Marker({ element: pin }).setLngLat([CLINIC.lng, CLINIC.lat]).addTo(mp);
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { map?.flyTo({ center: [CLINIC.lng, CLINIC.lat], zoom: 16.3, pitch: 52, bearing: -18, duration: 4200, essential: true }); io?.disconnect(); }
      }, { threshold: 0.45 });
      io.observe(el.current);
    })();
    return () => { dead = true; io?.disconnect(); map?.remove(); };
    // map is built once on mount; locale switch does not rebuild it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <div ref={el} className="ml" role="region" aria-label={L.common.mapAria} />;
}
