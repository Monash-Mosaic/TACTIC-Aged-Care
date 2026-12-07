"use client";

import { ShaderEffect } from "@figma/expressive-components";

import {
  manifest,
  render,
  setup,
} from "@/lib/custom-effects/CodeComponentId_55a4ca852373c81b69803326c5af7aa5f1af580b_758";

const ditherShader = {
  setup,
  render,
  manifest,
  params: {
    algorithm: "Bayer 16x16",
    monoColor: { r: 1, g: 1, b: 1, a: 1 },
    contrast: 1.159999966621399,
    levels: 2,
    mono: true,
    brightness: 77,
    pixelSize: 4,
  },
};

type AuthorPortraitProps = {
  src: string;
  alt: string;
};

/** Dithered portrait. The shader samples the <img>, so it must stay same-origin. */
export function AuthorPortrait({ src, alt }: AuthorPortraitProps) {
  return (
    <ShaderEffect className="relative h-[400px] w-[363px] shrink-0" shaders={[ditherShader]}>
      <div className="relative h-[400px] w-[363px]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            alt={alt}
            src={src}
            className="absolute top-[-0.05%] left-[-57.06%] h-[100.09%] w-[165.25%] max-w-none"
          />
        </div>
      </div>
    </ShaderEffect>
  );
}
