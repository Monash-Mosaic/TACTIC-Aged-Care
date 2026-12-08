import { render, screen } from "@testing-library/react";

import { FundingCredit } from "@/components/sections/funding-credit";
import { about } from "@/lib/site";

describe("FundingCredit", () => {
  it("renders the heading, funder, and logo", () => {
    render(<FundingCredit />);
    const { funding } = about;

    expect(screen.getByRole("heading", { level: 2, name: funding.heading })).toBeInTheDocument();
    expect(screen.getByText(funding.eyebrow)).toBeInTheDocument();
    expect(screen.getByText(funding.organisation)).toBeInTheDocument();
    expect(screen.getByRole("img", { name: funding.logoAlt })).toBeInTheDocument();
  });

  it("links the contact button", () => {
    render(<FundingCredit />);

    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
      "href",
      about.funding.contactHref
    );
  });
});
