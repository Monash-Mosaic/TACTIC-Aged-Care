#!/usr/bin/env node
/**
 * Build-time dithering for site imagery.
 *
 * Reads every image in `assets/dither/` and writes a black-and-white, ordered-dither (Bayer)
 * PNG with the same name to `public/images/dithered/`. This is a port of the Figma "Dither"
 * shader (Bayer 16x16, mono, 2 levels) so the effect no longer needs WebGPU at runtime.
 *
 * Usage: npm run dither -- [--width 600] [--pixel-size 4] [--scale 2]
 *   --width       Width in CSS px the image is displayed at (default: source width).
 *                 Blocks are sized relative to this, so the pattern matches the layout.
 *   --pixel-size  Dither block size in CSS px (default 2). The Figma file specifies 4 device
 *                 px, which the shader rendered as 2 CSS px on 2x screens; use 4 for a coarser grid.
 *   --scale       Output density multiplier for sharp screens (default 2).
 *   --brightness  Shader brightness, 0-200, 100 = neutral (default 77).
 *   --contrast    Shader contrast, 0.5-2 (default 1.16).
 *   --levels      Tone levels per channel, 2-8 (default 2 = pure black and white).
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const inputDir = path.join(root, "assets", "dither");
const outputDir = path.join(root, "public", "images", "dithered");
const BAYER_SIZE = 16;
const EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function parseOptions(argv) {
  const options = {
    width: null,
    pixelSize: 2,
    scale: 2,
    brightness: 77,
    contrast: 1.16,
    levels: 2,
  };
  const keys = {
    "--width": "width",
    "--pixel-size": "pixelSize",
    "--scale": "scale",
    "--brightness": "brightness",
    "--contrast": "contrast",
    "--levels": "levels",
  };

  for (let i = 0; i < argv.length; i += 2) {
    const key = keys[argv[i]];
    const value = Number(argv[i + 1]);
    if (!key || !Number.isFinite(value)) {
      throw new Error(`Invalid option: ${argv[i]} ${argv[i + 1] ?? ""}`.trim());
    }
    options[key] = value;
  }
  return options;
}

/** Recursive Bayer matrix, identical to the shader's `bayerMatrix`. */
function bayerMatrix(n) {
  if (n === 1) return [[0]];
  const small = bayerMatrix(n / 2);
  const half = n / 2;
  const quadrantOffset = [
    [0, 2],
    [3, 1],
  ];
  const matrix = [];
  for (let y = 0; y < n; y++) {
    matrix[y] = [];
    for (let x = 0; x < n; x++) {
      const base = small[y % half][x % half] * 4;
      matrix[y][x] = base + quadrantOffset[Math.floor(y / half)][Math.floor(x / half)];
    }
  }
  return matrix;
}

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const luma = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

/** Quantise a 0-1 tone with an ordered-dither threshold (the shader's `quantize`). */
function quantize(tone, threshold, levels) {
  const top = levels - 1;
  const offset = (threshold - 0.5) / top;
  return clamp01(Math.round((tone + offset) * top) / top);
}

async function ditherImage(inputPath, outputPath, options) {
  const { pixelSize, scale, levels } = options;
  const bright = (options.brightness - 100) / 200;
  const thresholds = bayerMatrix(BAYER_SIZE).map((row) =>
    row.map((value) => (value + 0.5) / (BAYER_SIZE * BAYER_SIZE))
  );

  const { width: sourceWidth, height: sourceHeight } = await sharp(inputPath).metadata();
  const displayWidth = options.width ?? sourceWidth;
  const displayHeight = Math.round((sourceHeight * displayWidth) / sourceWidth);

  // One cell per `pixelSize` CSS px, like the shader's working buffer.
  const cols = Math.max(1, Math.ceil(displayWidth / pixelSize));
  const rows = Math.max(1, Math.ceil(displayHeight / pixelSize));

  const { data } = await sharp(inputPath)
    .ensureAlpha()
    .resize(cols, rows, { fit: "fill", kernel: "linear" })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.alloc(cols * rows * 4);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const adjust = (channel) => clamp01((channel / 255 - 0.5) * options.contrast + 0.5 + bright);
      const tone = luma(adjust(data[i]), adjust(data[i + 1]), adjust(data[i + 2]));
      const value = Math.round(
        quantize(tone, thresholds[y % BAYER_SIZE][x % BAYER_SIZE], levels) * 255
      );
      out[i] = value;
      out[i + 1] = value;
      out[i + 2] = value;
      out[i + 3] = data[i + 3];
    }
  }

  const block = pixelSize * scale;
  await sharp(out, { raw: { width: cols, height: rows, channels: 4 } })
    .resize(cols * block, rows * block, { kernel: "nearest" })
    .extract({
      left: 0,
      top: 0,
      width: Math.round(displayWidth * scale),
      height: Math.round(displayHeight * scale),
    })
    .png({ compressionLevel: 9 })
    .toFile(outputPath);

  return { width: Math.round(displayWidth * scale), height: Math.round(displayHeight * scale) };
}

async function main() {
  const options = parseOptions(process.argv.slice(2));
  const files = (await readdir(inputDir)).filter((name) =>
    EXTENSIONS.has(path.extname(name).toLowerCase())
  );

  if (files.length === 0) {
    console.log(`No images found in ${path.relative(root, inputDir)}`);
    return;
  }

  await mkdir(outputDir, { recursive: true });
  for (const file of files) {
    const outputName = `${path.parse(file).name}.png`;
    const size = await ditherImage(
      path.join(inputDir, file),
      path.join(outputDir, outputName),
      options
    );
    console.log(`${file} -> public/images/dithered/${outputName} (${size.width}x${size.height})`);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
