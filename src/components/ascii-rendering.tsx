import { type AsciiFileName, getAsciiContent, isAsciiFileName } from "@/lib/ascii";
import { cn } from "@/lib/cn";

type AsciiRenderingProps = {
  /** ASCII source file name, including the `.txt` extension (e.g. `portrait-02.txt`). */
  fileName: AsciiFileName;
  className?: string;
  /** Accessible label for the rendered artwork. */
  alt?: string;
};

/** Advance width of one monospace glyph in `em` (Geist Mono is 600/1000). */
const CHAR_WIDTH_EM = 0.6;
/** Avoid sub-pixel clipping at the frame edge. */
const FIT_SLACK = 0.98;

/**
 * Trailing regular spaces are often dropped from layout width even with
 * `white-space: pre`. Non-breaking spaces keep the full ASCII grid width.
 */
function preserveAsciiWidth(content: string) {
  return content.replace(/ +$/gm, (spaces) => "\u00A0".repeat(spaces.length));
}

function getGridSize(content: string) {
  const lines = content.replace(/\n+$/, "").split("\n");
  return {
    cols: Math.max(1, ...lines.map((line) => line.length)),
    rows: Math.max(1, lines.length),
  };
}

/**
 * Fits the ASCII grid inside its frame with CSS alone: the frame is a size
 * container, and the font-size is locked to whichever of its width or height
 * runs out first. Renders fully on the server; no client JavaScript.
 *
 * Requires container query units (~96% of browsers). Older browsers ignore
 * the font-size and the art overflows its frame, cropped by `overflow-hidden`.
 *
 * `content-visibility: auto` lazily renders the art: the browser skips its
 * layout and paint until the frame nears the viewport.
 */
export function AsciiRendering({
  fileName,
  className,
  alt = "ASCII artwork",
}: AsciiRenderingProps) {
  if (!isAsciiFileName(fileName)) {
    throw new Error(`Unknown ASCII file: ${fileName}`);
  }

  const raw = getAsciiContent(fileName);
  const { cols, rows } = getGridSize(raw);

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative min-h-0 min-w-0 flex-1 overflow-hidden font-mono [content-visibility:auto]",
        className
      )}
      style={{ containerType: "size" }}
    >
      <pre
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 m-0 -translate-x-1/2 -translate-y-1/2 whitespace-pre font-mono leading-none text-ink"
        style={{
          fontSize: `calc(min(100cqw / ${cols * CHAR_WIDTH_EM}, 100cqh / ${rows}) * ${FIT_SLACK})`,
          lineHeight: 1,
        }}
      >
        {preserveAsciiWidth(raw)}
      </pre>
    </div>
  );
}
