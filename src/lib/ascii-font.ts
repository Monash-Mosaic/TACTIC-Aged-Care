import localFont from "next/font/local";

/**
 * Geist Mono subset to the characters in `public/ascii_files/` (used only by ASCII art).
 * Regenerate with `npm run font:ascii` when new art adds characters.
 *
 * Applied in the root layout so its `@font-face` ships in the layout stylesheet
 * and its `<link rel="preload">` is in every route's server-rendered HTML.
 * (Applying it from a component instead adds a second render-blocking
 * stylesheet on those routes.)
 */
export const asciiFont = localFont({
  src: "../../assets/fonts/geist-mono-ascii.woff2",
  variable: "--font-geist-mono",
  weight: "400",
  preload: true,
  adjustFontFallback: false,
  fallback: ["ui-monospace", "monospace"],
});
