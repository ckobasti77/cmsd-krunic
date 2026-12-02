# Architecture rules

## Text Reveal (site-wide word-by-word copy entrance)

ONE system owns the opacity of readable copy: `lib/textReveal.ts` +
`constants/textRevealConfig.ts` (mounted once via `<TextRevealGlobal />` in
`app/layout.tsx`). Contract params live in `TEXT_REVEAL` — do not tune them
in components.

Rules:

- **Never animate copy opacity in a component.** No `autoAlpha` / `opacity`
  tweens on headings, paragraphs, list items, labels or counter spans.
  Non-text entrances (clipPath, drawSVG, y/x transforms, scale) are fine —
  but transform-only: never fade text yourself, the engine fades it.
- Splitting **moves** the original text node (React-safe), never clones.
  Split hosts carry `data-reveal-state="pending|revealed"` + `data-no-translate`.
- Opt-outs: `data-reveal="off"` on an island whose component owns its own
  timeline (Hero, Mohs pinned steps — these two are the sanctioned case-2
  callers of `splitWords` directly). `skipSelector` covers chrome
  (`.hdr .util .ribbon .mbar .drawer .sheet .footer .rv .band .toast .btn
  .chip .sr-only` + form fields) — document any new opt-out inline.
- Opt-in for non-tag copy hosts: `data-reveal="text"` (e.g. Zdrava `.qq`).
- `setLang` calls `restoreAll()` synchronously BEFORE the state update —
  a split DOM must never survive a locale swap.
- Reduced motion: the hiding CSS is media-gated, the engine never mounts.
  `<noscript>` re-shows everything. Copy must never be permanently hidden.
- Counters (`[data-v]`, JS count-up hosts) always degrade to block fade.

Verification tools: `tools/textreveal-verify.mjs` (zero invisible copy,
pending==0, reduced: zero split words), `tools/textreveal-langwalk.mjs`
(five-locale switch with strict +250 ms zero-split-window),
`tools/textreveal-baseline.mjs` (innerText parity pre/post).
