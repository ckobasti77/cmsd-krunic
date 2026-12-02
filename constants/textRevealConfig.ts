// constants/textRevealConfig.ts
// THE TEXT-REVEAL CONTRACT. Read .claude/rules/architecture.md "Text Reveal"
// before changing anything here. This config compiles into a CSS string that
// app/layout.tsx inlines in <head>, so copy is hidden before first paint.

export const TEXT_REVEAL = {
  enterRatio: 0.15, // reveal fires ~15% into the viewport (IO bottom rootMargin)
  maxWords: 60, // more words  -> block fade instead of word split
  stagger: 0.028,
  duration: 0.55,
  ease: "power3.out",
  yPx: 14,
  blurPx: 6,
  order: "random" as "random" | "sequential",
};

// Tags that carry readable copy. Plus standalone span eyebrows/labels that
// are not inside copy, a link, a button or a form label.
const TAG_CANDIDATES = ["h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "dt", "dd", "blockquote", "figcaption"];
export const SPAN_CANDIDATE =
  "span:not(a span, button span, label span, h1 span, h2 span, h3 span, h4 span, h5 span, h6 span, p span, li span, dt span, dd span, blockquote span, figcaption span, .reveal-word, [data-reveal-state] span)";
export const candidateSelector = [...TAG_CANDIDATES, SPAN_CANDIDATE, '[data-reveal="text"]'].join(", ");

// Chrome that must be readable instantly (header, sticky bars, overlays, forms,
// buttons/chips, footer legal line, review-card quotes, credential marquee,
// aria-live toast, screen-reader-only lists — the last two must never be
// observed or the zero-invisible-copy audit can never pass).
export const skipSelector = [
  ".util",
  ".hdr",
  ".ribbon",
  ".mbar",
  ".drawer",
  ".sheet", // header / sticky bar / overlays
  ".footer", // footer legal line
  ".rv",
  ".band", // review quotes + credential marquee subtree
  "input",
  "textarea",
  "select",
  "label",
  ".drop",
  ".toast", // form fields + labels + dropzone + toast
  ".btn",
  ".chip",
  ".sr-only", // button/chip text + a11y-only content
  ".peek", // cursor-following result preview: visibility-toggled popover copy
  '[class*="maplibregl"]', // maplibre controls/attribution chrome
].join(", ");

export const OFF_SELECTOR = '[data-reveal="off"]';

// Elements a JS counter tween owns (writes el.textContent) — block fade only,
// never split. Used by lib/textReveal.ts only; not part of the CSS.
export const COUNTER_SELECTOR = "[data-v]";

// ---- CSS compilation --------------------------------------------------------
const SKIP_PARTS = skipSelector.split(",").map((s) => s.trim());
const EXEMPT = [[...SKIP_PARTS.map((s) => `${s}, ${s} *`), `${OFF_SELECTOR}, ${OFF_SELECTOR} *`].join(", ")].join(", ");

// Hide rules get specificity 0 via :where() so the [data-reveal-state] reveal
// rule and GSAP inline styles can override them.
// NOTE: do NOT split candidate selectors on "," — SPAN_CANDIDATE contains
// commas inside :not(); each entry here is one atomic selector.
export function compileRevealCss(): string {
  const hidden = [...TAG_CANDIDATES, SPAN_CANDIDATE, '[data-reveal="text"]'].map((sel) => `${sel}:not(${EXEMPT})`);
  return [
    `@media (prefers-reduced-motion: no-preference){`,
    `:where(${hidden.join(",")}){opacity:0}`,
    `[data-reveal-state],[data-reveal-state] *{opacity:1}`,
    `.reveal-word{display:inline;opacity:0;will-change:opacity,transform,filter}`,
    `}`,
  ].join("");
}

// No-JS (or blocked-JS) must NEVER see blank copy: make everything visible.
export function compileNoscriptCss(): string {
  return `@media (prefers-reduced-motion: no-preference){${candidateSelector}{opacity:1 !important}.reveal-word{opacity:1 !important}}`;
}

export const TEXT_REVEAL_CSS = compileRevealCss();
export const TEXT_REVEAL_NOSCRIPT_CSS = compileNoscriptCss();
