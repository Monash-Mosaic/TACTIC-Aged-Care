/**
 * @jest-environment node
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { brotliDecompressSync } from "node:zlib";

const root = path.resolve(__dirname, "../..");
const FONT_PATH = path.join(root, "assets/fonts/geist-mono-ascii.woff2");
const ASCII_DIR = path.join(root, "public/ascii_files");
/** Characters `AsciiRendering` emits on top of the file content. */
const RENDERED_CHARS = [" ", "\u00A0"];
const MAX_FONT_BYTES = 4096;

/** WOFF2 known-table tags, indexed by the 6-bit tag field of a table directory entry. */
const KNOWN_TAGS = (
  "cmap head hhea hmtx maxp name OS/2 post cvt  fpgm glyf loca prep CFF  VORG EBDT EBLC gasp " +
  "hdmx kern LTSH PCLT VDMX vhea vmtx BASE GDEF GPOS GSUB EBSC JSTF MATH CBDT CBLC COLR CPAL " +
  "SVG  sbix acnt avar bdat bloc bsln cvar fdsc feat fmtx fvar gvar hsty just lcar mort morx " +
  "opbd prop trak Zapf Silf Glat Gloc Feat Sill"
)
  .match(/.{4} ?/g)
  ?.map((tag) => tag.slice(0, 4)) as string[];

function readBase128(buf: Buffer, start: number) {
  let value = 0;
  let pos = start;
  for (let i = 0; i < 5; i++) {
    const byte = buf[pos++];
    value = value * 128 + (byte & 0x7f);
    if ((byte & 0x80) === 0) return { value, next: pos };
  }
  throw new Error("Invalid UIntBase128");
}

/** Returns the raw `cmap` table from a single-font WOFF2 file. */
function readCmapTable(woff2: Buffer): Buffer {
  if (woff2.toString("latin1", 0, 4) !== "wOF2") throw new Error("Not a WOFF2 file");
  const numTables = woff2.readUInt16BE(12);
  const compressedSize = woff2.readUInt32BE(20);

  let pos = 48;
  let offset = 0;
  let cmap: { offset: number; length: number } | undefined;
  for (let i = 0; i < numTables; i++) {
    const flags = woff2[pos++];
    let tag = KNOWN_TAGS[flags & 0x3f];
    if ((flags & 0x3f) === 0x3f) {
      tag = woff2.toString("latin1", pos, pos + 4);
      pos += 4;
    }
    const version = flags >> 6;
    const orig = readBase128(woff2, pos);
    pos = orig.next;
    let length = orig.value;
    const transformed = tag === "glyf" || tag === "loca" ? version === 0 : version !== 0;
    if (transformed) {
      const transform = readBase128(woff2, pos);
      pos = transform.next;
      length = transform.value;
    }
    if (tag === "cmap") cmap = { offset, length };
    offset += length;
  }

  if (!cmap) throw new Error("Font has no cmap table");
  const tables = brotliDecompressSync(woff2.subarray(pos, pos + compressedSize));
  return tables.subarray(cmap.offset, cmap.offset + cmap.length);
}

/** Code points the font maps to a real glyph (cmap format 4 or 12). */
function mappedCodePoints(cmap: Buffer): Set<number> {
  const points = new Set<number>();
  const numSubtables = cmap.readUInt16BE(2);
  for (let i = 0; i < numSubtables; i++) {
    const sub = cmap.readUInt32BE(4 + i * 8 + 4);
    const format = cmap.readUInt16BE(sub);

    if (format === 4) {
      const segX2 = cmap.readUInt16BE(sub + 6);
      const ends = sub + 14;
      const starts = ends + segX2 + 2;
      const deltas = starts + segX2;
      const rangeOffsets = deltas + segX2;
      for (let s = 0; s < segX2; s += 2) {
        const start = cmap.readUInt16BE(starts + s);
        const end = cmap.readUInt16BE(ends + s);
        const delta = cmap.readUInt16BE(deltas + s);
        const rangeOffset = cmap.readUInt16BE(rangeOffsets + s);
        for (let c = start; c <= end && c !== 0xffff; c++) {
          let glyph = c;
          if (rangeOffset !== 0) {
            glyph = cmap.readUInt16BE(rangeOffsets + s + rangeOffset + 2 * (c - start));
            if (glyph === 0) continue;
          }
          if ((glyph + delta) & 0xffff) points.add(c);
        }
      }
    } else if (format === 12) {
      const groups = cmap.readUInt32BE(sub + 12);
      for (let g = 0; g < groups; g++) {
        const base = sub + 16 + g * 12;
        const start = cmap.readUInt32BE(base);
        const end = cmap.readUInt32BE(base + 4);
        const firstGlyph = cmap.readUInt32BE(base + 8);
        for (let c = start; c <= end; c++) if (firstGlyph + (c - start) !== 0) points.add(c);
      }
    }
  }
  return points;
}

function missingFrom(points: Set<number>, chars: Iterable<string>) {
  const missing = new Set<string>();
  for (const char of chars) {
    if (char === "\n" || char === "\r") continue;
    if (!points.has(char.codePointAt(0) ?? -1)) missing.add(char);
  }
  return [...missing];
}

describe("ASCII art subset font", () => {
  const font = readFileSync(FONT_PATH);
  const points = mappedCodePoints(readCmapTable(font));

  it.each(readdirSync(ASCII_DIR).filter((file) => file.endsWith(".txt")))(
    "has a glyph for every character in %s (run `npm run font:ascii` if not)",
    (file) => {
      const content = readFileSync(path.join(ASCII_DIR, file), "utf8");
      expect(missingFrom(points, content)).toEqual([]);
    }
  );

  it("has glyphs for the spaces AsciiRendering emits", () => {
    expect(missingFrom(points, RENDERED_CHARS)).toEqual([]);
  });

  it("stays a small subset", () => {
    expect(font.length).toBeLessThanOrEqual(MAX_FONT_BYTES);
  });
});
