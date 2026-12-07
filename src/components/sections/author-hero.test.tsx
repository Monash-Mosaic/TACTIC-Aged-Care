import { render, screen } from "@testing-library/react";

import { AuthorHero } from "@/components/sections/author-hero";
import { about } from "@/lib/site";

jest.mock("@/components/sections/author-portrait", () => ({
  AuthorPortrait: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

describe("AuthorHero", () => {
  it("renders the eyebrow, name, and bio", () => {
    render(<AuthorHero />);

    expect(screen.getByText(about.eyebrow)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: about.name })).toBeInTheDocument();
    expect(screen.getByText(about.bio)).toBeInTheDocument();
  });

  it("renders the message and LinkedIn actions", () => {
    render(<AuthorHero />);

    expect(screen.getByRole("link", { name: "Send a Message" })).toHaveAttribute(
      "href",
      about.messageHref
    );
    expect(screen.getByRole("link", { name: "Connect on LinkedIn" })).toHaveAttribute(
      "href",
      about.linkedinHref
    );
  });

  it("renders the author portrait", () => {
    render(<AuthorHero />);

    expect(screen.getByRole("img", { name: about.portraitAlt })).toHaveAttribute(
      "src",
      "/images/about/author-portrait.png"
    );
  });
});
