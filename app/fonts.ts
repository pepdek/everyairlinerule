import localFont from "next/font/local";

// B612 was drawn for Airbus cockpit screens: built to be read fast, under stress.
export const display = localFont({
  src: [{ path: "./fonts/b612-latin-700-normal.woff2", weight: "700" }, { path: "./fonts/b612-latin-400-normal.woff2", weight: "400" }],
  variable: "--f-display", display: "swap", preload: true,
});
export const figures = localFont({ src: "./fonts/b612-mono-latin-700-normal.woff2", weight: "700", variable: "--f-figures", display: "swap", preload: false });
// Source Serif reads like the printed rulebook the answers come from.
export const text = localFont({
  src: [{ path: "./fonts/source-serif-4-latin-400-normal.woff2", weight: "400" }, { path: "./fonts/source-serif-4-latin-600-normal.woff2", weight: "600" }],
  variable: "--f-text", display: "swap", preload: false,
});
