import { render, screen } from "@testing-library/react";

import { Button } from "@/components/elements/button";

describe("Button", () => {
  it("renders a link to the given href", () => {
    render(<Button href="/about">About Us</Button>);

    expect(screen.getByRole("link", { name: "About Us" })).toHaveAttribute("href", "/about");
  });

  it("marks the current page", () => {
    render(
      <Button href="/" current>
        Home
      </Button>
    );

    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  });

  it("shows an arrow when requested", () => {
    const { container } = render(
      <Button href="/tool" showArrow>
        Get the Tool
      </Button>
    );

    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("applies the dark variant and large size", () => {
    render(
      <Button href="/contact" variant="dark" size="lg">
        Contact
      </Button>
    );

    const link = screen.getByRole("link", { name: "Contact" });
    expect(link).toHaveClass("bg-button-hover-bg", "min-h-12");
    expect(link).not.toHaveClass("h-10");
  });

  it("applies the light variant", () => {
    render(
      <Button href="/contact" variant="light">
        LinkedIn
      </Button>
    );

    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveClass(
      "border-button-border",
      "bg-button-bg"
    );
  });

  it("renders a custom icon instead of the arrow", () => {
    const { container } = render(
      <Button href="/tool" showArrow icon={<span data-testid="custom-icon" />}>
        Get the Tool
      </Button>
    );

    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });
});
