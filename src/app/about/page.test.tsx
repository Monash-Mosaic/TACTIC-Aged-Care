import { render, screen } from "@testing-library/react";

import AboutPage, { metadata } from "@/app/about/page";
import { about } from "@/lib/site";

describe("AboutPage", () => {
  it("sets the page title", () => {
    expect(metadata.title).toBe("About Us");
  });

  it("composes the hero and funding credit", () => {
    render(<AboutPage />);

    expect(screen.getByRole("heading", { level: 1, name: about.name })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: about.funding.heading })
    ).toBeInTheDocument();
  });

  it("leaves the footer to the root layout", () => {
    render(<AboutPage />);

    expect(screen.queryByRole("navigation", { name: "Footer" })).not.toBeInTheDocument();
  });
});
