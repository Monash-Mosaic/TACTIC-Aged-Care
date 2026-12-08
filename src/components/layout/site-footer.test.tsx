import { render, screen } from "@testing-library/react";

import { SiteFooter } from "@/components/layout/site-footer";
import { footerNav } from "@/lib/site";

describe("SiteFooter", () => {
  it("renders the footer navigation links", () => {
    render(<SiteFooter />);

    const nav = screen.getByRole("navigation", { name: "Footer" });
    for (const item of footerNav) {
      expect(nav).toContainElement(screen.getByRole("link", { name: item.label }));
      expect(screen.getByRole("link", { name: item.label })).toHaveAttribute("href", item.href);
    }
  });

  it("credits the funder and the developer", () => {
    render(<SiteFooter />);

    expect(screen.getByText("Funded by")).toBeInTheDocument();
    expect(screen.getByText("Developed by")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "MCCSA" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Mosaic/ })).toBeInTheDocument();
  });

  it("shows the copyright notice", () => {
    render(<SiteFooter />);

    expect(screen.getByText("All Rights Reserved . MCCSA")).toBeInTheDocument();
  });
});
