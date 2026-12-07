import { render, screen } from "@testing-library/react";

import AboutPage, { metadata } from "@/app/about/page";
import { about } from "@/lib/site";

jest.mock("@/components/sections/author-portrait", () => ({
  AuthorPortrait: () => <div data-testid="author-portrait" />,
}));

describe("AboutPage", () => {
  it("sets the page title", () => {
    expect(metadata.title).toBe("About Us");
  });

  it("composes the hero, funding credit, and footer", () => {
    render(<AboutPage />);

    expect(screen.getByRole("heading", { level: 1, name: about.name })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: about.funding.heading })
    ).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Footer" })).toBeInTheDocument();
  });
});
