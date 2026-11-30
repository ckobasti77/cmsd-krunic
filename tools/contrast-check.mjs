import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const root = css.slice(css.indexOf(":root {"), css.indexOf("}", css.indexOf(":root {")));
const tok = (n) => (root.match(new RegExp(`--${n}:\\s*(#[0-9a-f]{6})`, "i")) || [])[1];
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const bgs = { paper: tok("paper"), white: tok("white"), tint: tok("tint"), "tint-2": tok("tint-2") };
let fail = 0;
for (const name of ["ink", "muted", "faint", "brand", "accent-ink"]) {
  const c = tok(name);
  const row = Object.entries(bgs).map(([k, b]) => `${k}=${cr(c, b).toFixed(2)}`);
  const min = Math.min(...Object.values(bgs).map((b) => cr(c, b)));
  const pass = min >= 4.5; if (!pass) fail++;
  console.log(`--${name} ${c}  ${row.join("  ")}  ${pass ? "PASS" : "FAIL"} (min ${min.toFixed(2)})`);
}
console.log("dark-surface tokens (on --ink, non-body):",
  Object.entries({ "on-ink": tok("on-ink"), "on-ink-dim": tok("on-ink-dim"), "accent-on-ink": tok("accent-on-ink") })
    .map(([k, v]) => `${k}=${cr(v, tok("ink")).toFixed(2)}`).join("  "));
process.exit(fail ? 1 : 0);
