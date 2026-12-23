import portrait02 from "../../public/ascii_files/portrait-02.txt";

/**
 * Build-time registry of ASCII art files.
 * Content is imported as strings by the bundler — never fetched at runtime.
 */
const asciiRegistry = {
  "portrait-02.txt": portrait02,
} as const;

export type AsciiFileName = keyof typeof asciiRegistry;

export function getAsciiContent(fileName: AsciiFileName): string {
  return asciiRegistry[fileName];
}

export function isAsciiFileName(fileName: string): fileName is AsciiFileName {
  return Object.hasOwn(asciiRegistry, fileName);
}
