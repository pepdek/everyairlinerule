// WCAG 2.2 contrast for every text and UI pair, read from app/globals.css.
import { readFileSync } from "node:fs";
const css = readFileSync("app/globals.css", "utf8");
const c = Object.fromEntries([...css.matchAll(/--color-([a-z-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
c.white = "#ffffff";
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(c[a]), lum(c[b])].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const pairs = [["ink", "white", 4.5], ["ink", "panel", 4.5], ["muted", "white", 4.5], ["muted", "panel", 4.5], ["muted", "ground", 4.5], ["ink", "ground", 4.5],
  ["white", "signal", 4.5], ["white", "signal-deep", 4.5], ["white", "ink", 4.5], ["night-text", "ink", 4.5],
  ["edge", "white", 3], ["edge", "panel", 3], ["signal", "white", 3], ["signal", "panel", 3]];
let bad = 0;
for (const [f, b, min] of pairs) { const r = ratio(f, b); if (r < min) bad++; console.log(`${r < min ? "FAIL" : "ok  "} ${f} on ${b}: ${r.toFixed(2)} (needs ${min})`); }
process.exit(bad);
