#!/usr/bin/env node
/**
 * Build the subset monospace font used by ASCII art.
 *
 * Downloads Geist Mono (SIL OFL 1.1) from the google/fonts repository, pins it to weight 400,
 * and keeps only the characters used in `public/ascii_files/*.txt` plus the space and
 * non-breaking space that `AsciiRendering` emits. Writes `assets/fonts/geist-mono-ascii.woff2`,
 * which `src/lib/ascii-font.ts` loads with `next/font/local` (applied in `src/app/layout.tsx`).
 *
 * Re-run after adding ASCII art with new characters; `tests/lib/ascii-font.test.ts` fails until
 * you do.
 *
 * Uses `subset-font` (HarfBuzz compiled to WebAssembly), so no native tools are needed.
 * Usage: npm run font:ascii
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

const SOURCE_URL = "https://github.com/google/fonts/raw/main/ofl/geistmono/GeistMono%5Bwght%5D.ttf";
const WEIGHT = 400;
/** Always kept: space, and the non-breaking space used to preserve trailing columns. */
const BASE_CHARS = " \u00A0";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const asciiDir = path.join(root, "public", "ascii_files");
const output = path.join(root, "assets", "fonts", "geist-mono-ascii.woff2");

async function collectChars() {
  const chars = new Set(BASE_CHARS);
  for (const file of await readdir(asciiDir)) {
    if (!file.endsWith(".txt")) continue;
    for (const char of await readFile(path.join(asciiDir, file), "utf8")) {
      if (char !== "\n" && char !== "\r") chars.add(char);
    }
  }
  return [...chars].sort().join("");
}

async function main() {
  const text = await collectChars();

  const response = await fetch(SOURCE_URL);
  if (!response.ok) throw new Error(`Download failed (${response.status}): ${SOURCE_URL}`);
  const source = Buffer.from(await response.arrayBuffer());

  const subset = await subsetFont(source, text, {
    targetFormat: "woff2",
    variationAxes: { wght: WEIGHT },
    keepFeatures: [],
    noHinting: true,
    // HarfBuzz keeps name IDs 0-6; also keep the licence (13-14) for OFL compliance.
    preserveNameIds: [13, 14],
  });

  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, subset);

  console.log(
    `Wrote ${path.relative(root, output)} (${subset.length} B) covering ${JSON.stringify(text)}`
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
