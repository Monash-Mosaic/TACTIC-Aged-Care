"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";

import { getAsciiContent, isAsciiFileName, type AsciiFileName } from "@/lib/ascii";

type AsciiRenderingProps = {
  /** ASCII source file name, including the `.txt` extension (e.g. `portrait-02.txt`). */
  fileName: AsciiFileName;
  className?: string;
  /** Accessible label for the rendered artwork. */
  alt?: string;
};

/** Reference size used to measure the unscaled ASCII grid. */
const MEASURE_FONT_SIZE_PX = 10;
/** Avoid sub-pixel clipping at the frame edge. */
const FIT_SLACK = 0.98;

/**
 * Trailing regular spaces are often dropped from layout width even with
 * `white-space: pre`. Non-breaking spaces keep the full ASCII grid width.
 */
function preserveAsciiWidth(content: string) {
  return content.replace(/ +$/gm, (spaces) => "\u00A0".repeat(spaces.length));
}

function measureAsciiSize(content: string, fontFamily: string) {
  const probe = document.createElement("pre");
  probe.textContent = content;
  probe.style.cssText = [
    "position:absolute",
    "left:-99999px",
    "top:0",
    "margin:0",
    `font-size:${MEASURE_FONT_SIZE_PX}px`,
    "line-height:1",
    "white-space:pre",
    `font-family:${fontFamily}`,
    "visibility:hidden",
    "pointer-events:none",
  ].join(";");
  document.body.appendChild(probe);
  const width = probe.scrollWidth;
  const height = probe.scrollHeight;
  document.body.removeChild(probe);
  return { width, height };
}

export function AsciiRendering({
  fileName,
  className,
  alt = "ASCII artwork",
}: AsciiRenderingProps) {
  if (!isAsciiFileName(fileName)) {
    throw new Error(`Unknown ASCII file: ${fileName}`);
  }

  const content = useMemo(
    () => preserveAsciiWidth(getAsciiContent(fileName)),
    [fileName]
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const [fontSize, setFontSize] = useState(1);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const updateFit = () => {
      const frameWidth = container.clientWidth;
      const frameHeight = container.clientHeight;
      if (frameWidth <= 0 || frameHeight <= 0) {
        return;
      }

      const fontFamily = getComputedStyle(container).fontFamily || "monospace";
      const { width: naturalWidth, height: naturalHeight } = measureAsciiSize(
        content,
        fontFamily
      );
      if (naturalWidth <= 0 || naturalHeight <= 0) {
        return;
      }

      const nextSize =
        Math.min(frameWidth / naturalWidth, frameHeight / naturalHeight) *
        MEASURE_FONT_SIZE_PX *
        FIT_SLACK;

      setFontSize((prev) => (Math.abs(prev - nextSize) < 0.05 ? prev : nextSize));
      setReady(true);
    };

    updateFit();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(updateFit);
    observer.observe(container);
    return () => observer.disconnect();
  }, [content]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={alt}
      className={[
        "relative min-h-0 min-w-0 flex-1 overflow-hidden font-mono",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <pre
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 m-0 -translate-x-1/2 -translate-y-1/2 whitespace-pre font-mono leading-none text-ink"
        style={{
          fontSize,
          lineHeight: 1,
          opacity: ready ? 1 : 0,
        }}
      >
        {content}
      </pre>
    </div>
  );
}
