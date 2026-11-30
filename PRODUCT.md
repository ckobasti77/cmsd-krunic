# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- Primary: people (mostly 35+) in Belgrade and the region who noticed a change on their skin and want to know, fast, whether it is dangerous and when they can be seen.
- Patients with a skin-cancer diagnosis (BCC/SCC) and their families, often from Bosnia and Herzegovina, Montenegro, North Macedonia, Romania, Hungary, researching Mohs surgery.
- Aesthetic patients (botox, fillers, mesotherapy, peels, PRP) comparing price and booking.
- Patients who need discretion (sexually transmitted infections), who may book under a pseudonym.
- Evaluator for this build: Prof. dr Aleksandar Krunić, shown as a sales prototype by Enigma IT next to a PDF proposal.

## Product Purpose
Website for CMSD – Centar za Mohs hirurgiju i dermatovenerologiju, Prof. dr Krunić (Požarevačka 32, Vračar, Beograd). Turn a patient's worry into a booked appointment without waiting for a callback. Success: the visitor books a slot (or sends a biopsy report) in minutes.

## Positioning
Prof. dr Aleksandar Krunić holds the American Board of Dermatology certification for Micrographic (Mohs) surgery and ICDP dermatopathology qualification; the surgeon who operates also reads the sample under the microscope, so the result is known the same day in one visit.

## Operating Context
- Hours: Mon–Fri 10–20, Sat 10–14. Phones 064 133 01 50, 011 7644 179. info@cmsd-krunic.com.
- Payment: cash, Visa, Mastercard, DinaCard; from abroad in EUR/USD. Insurers: Uniqa, Wiener Städtische, DDOR, Triglav, Milenijum, Globos, Sava.
- Contact also via Viber, WhatsApp, Telegram.

## Capabilities and Constraints
- Stack: existing Next.js 16 (App Router, cacheComponents) + Tailwind 4 project; GSAP + @gsap/react for motion; MapLibre GL for the map.
- This build is a UI prototype: booking, quiz, uploads and messages are front-end only and must say so (no backend, no data sent).
- Scope: home page + /mohs-hirurgija page.
- Languages planned SR/EN/RU/DE; prototype translates only part of the home page to EN.

## Brand Commitments
- CMSD wordmark (navy #203888) and ring emblem; existing proposal world (navy ink, single rose accent, Instrument Serif + Hanken Grotesk + IBM Plex Mono) is binding so the site matches the PDF proposal.
- Real names: Prof. dr Aleksandar Krunić, Spec. dr med. Mohammed Alaaraj, Prim. mr sci. med. Zoran Žikić.

## Evidence on Hand
- Real photos: hero microscope, Prof. Krunić in the lab, team portraits (public/img).
- Real price list (~67 items, valid from 01.12.2024), real FAQ topics, one PlanPlus review (Jelena D.) to be shown only with permission.
- Counts from the current site: 3.804+ patients. Do not invent other statistics, awards, testimonials or cure rates.

## Product Principles
1. From worry to a booked slot in as few steps as possible.
2. Show the rare expertise in the first three seconds.
3. Price is visible before the patient has to call.
4. Discretion is a first-class path, not a footnote.
5. Never fabricate medical claims; prototype behaviour is labelled.

## Accessibility & Inclusion
Older audience: "Veća slova" toggle, large tap targets, always-visible phone, reduced-motion support.
