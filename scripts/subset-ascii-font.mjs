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
 * Requires Python 3 with fontTools and brotli: `pip install fonttools brotli`.
 * Usage: npm run font:ascii
 */
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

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

function python(args) {
  execFileSync("python3", ["-m", ...args], { stdio: "inherit" });
}

async function main() {
  const text = await collectChars();
  await mkdir(path.dirname(output), { recursive: true });
  const work = await mkdtemp(path.join(tmpdir(), "ascii-font-"));
  try {
    const source = path.join(work, "source.ttf");
    const pinned = path.join(work, "pinned.ttf");

    const response = await fetch(SOURCE_URL);
    if (!response.ok) throw new Error(`Download failed (${response.status}): ${SOURCE_URL}`);
    await writeFile(source, Buffer.from(await response.arrayBuffer()));

    python(["fontTools.varLib.instancer", source, `wght=${WEIGHT}`, "-o", pinned, "-q"]);
    python([
      "fontTools.subset",
      pinned,
      `--text=${text}`,
      "--flavor=woff2",
      `--output-file=${output}`,
      "--layout-features=",
      "--no-hinting",
      "--desubroutinize",
      // Keep copyright (0), names (1-6), and licence (13-14) for OFL compliance.
      "--name-IDs=0,1,2,3,4,5,6,13,14",
    ]);
  } finally {
    await rm(work, { recursive: true, force: true });
  }

  const size = (await readFile(output)).length;
  console.log(`Wrote ${path.relative(root, output)} (${size} B) covering ${JSON.stringify(text)}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
