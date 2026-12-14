import { render, screen } from "@testing-library/react";

import { AsciiRendering } from "@/components/ascii-rendering";
import { getAsciiContent } from "@/lib/ascii";

describe("AsciiRendering", () => {
  it("renders the build-time ASCII content in a flex-fill frame", () => {
    render(
      <div style={{ width: 480, height: 400, display: "flex" }}>
        <AsciiRendering fileName="portrait-02.txt" alt="Test ASCII portrait" />
      </div>
    );

    const art = screen.getByRole("img", { name: "Test ASCII portrait" });
    expect(art).toHaveClass("flex-1", "overflow-hidden", "min-h-0", "min-w-0");
    expect(art.querySelector("pre")?.textContent?.replace(/\u00A0/g, " ")).toBe(
      getAsciiContent("portrait-02.txt")
    );
  });
});
