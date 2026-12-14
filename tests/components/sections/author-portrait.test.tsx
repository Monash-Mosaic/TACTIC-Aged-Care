import { render, screen } from "@testing-library/react";

import { AuthorPortrait } from "@/components/sections/author-portrait";

describe("AuthorPortrait", () => {
  it("renders the pre-dithered portrait with its alt text", () => {
    render(
      <AuthorPortrait src="/images/dithered/author-portrait.png" alt="Portrait of the author" />
    );

    expect(screen.getByRole("img", { name: "Portrait of the author" })).toHaveAttribute(
      "src",
      "/images/dithered/author-portrait.png"
    );
  });

  it("does not let Next resample the image, which would blur the dither", () => {
    render(<AuthorPortrait src="/images/dithered/author-portrait.png" alt="Portrait" />);

    // Unoptimized images are served from their original path, not /_next/image.
    expect(screen.getByRole("img", { name: "Portrait" }).getAttribute("src")).not.toContain(
      "/_next/image"
    );
  });
});
