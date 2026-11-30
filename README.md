# CMSD – Prof. dr Krunić · prototip novog sajta

Next.js 16 (App Router) + GSAP 3 (ScrollTrigger, SplitText, DrawSVG, Flip) + MapLibre GL. Napravio Enigma IT kao prototip za prezentaciju: zakazivanje, test promene i slanje nalaza rade samo u pregledaču i ne šalju podatke.

## Pokretanje

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # produkcijski build
```

## Strane
- `/` — početna: test promene na koži, usluge, Mohs (pinovana scroll animacija), lepa koža, cenovnik sa pretragom, tim, znanje + FAQ, kontakt sa pravom mapom
- `/mohs-hirurgija` — „Sloj po sloj”: horizontalni scroll „Vaš dan u Centru”, indikacije, mapa uzorka, cene, nalaz biopsije, FAQ

## Gde je šta
- `lib/data.ts` — sve činjenice: cene (cenovnik od 01.12.2024), lekari, usluge, FAQ, adresa i koordinate
- `lib/slots.ts` — termini se generišu u pregledaču od današnjeg dana (prototip)
- `lib/gsap.ts` — registracija GSAP pluginova
- `app/components/*` — sekcije; `BookingSheet.tsx` je zakazivanje u 4 koraka
- `public/maplibre/maplibre-gl-worker.mjs` — worker za mapu (Turbopack ga ne pakuje sam); posle nadogradnje `maplibre-gl` ponovo ga kopiraj iz `node_modules/maplibre-gl/dist/`
- `PRODUCT.md`, `design-dna.json` — kontekst proizvoda i dizajn pravila
- `.claude/skills/gsap-*` — zvanični GSAP skillovi za Claude Code
