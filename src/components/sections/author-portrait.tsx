import Image from "next/image";

type AuthorPortraitProps = {
  src: string;
  alt: string;
};

/**
 * Pre-dithered portrait (see `npm run dither`). Cropped to the design's 363x400 frame.
 * `unoptimized` keeps Next from resampling the image, which would blur the dither pattern.
 */
export function AuthorPortrait({ src, alt }: AuthorPortraitProps) {
  return (
    <div className="relative h-[400px] w-[363px] shrink-0 overflow-hidden">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={800}
        unoptimized
        priority
        className="pointer-events-none absolute top-[-0.05%] left-[-57.06%] h-[100.09%] w-[165.25%] max-w-none"
      />
    </div>
  );
}
