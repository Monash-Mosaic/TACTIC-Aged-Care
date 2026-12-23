import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";

import { AsciiRendering } from "@/components/helpers/ascii-rendering";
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
    // Lazily rendered: layout and paint are skipped until the frame nears the viewport.
    expect(art).toHaveClass("[content-visibility:auto]");
    expect(art.querySelector("pre")?.textContent?.replace(/\u00A0/g, " ")).toBe(
      getAsciiContent("portrait-02.txt")
    );
  });

  it("server-renders with the font-size locked to the frame by CSS", () => {
    const html = renderToStaticMarkup(
      <AsciiRendering fileName="portrait-02.txt" alt="Test ASCII portrait" />
    );

    expect(html).toContain("container-type:size");
    // portrait-02.txt is a 200 × 66 grid; glyphs are 0.6em wide.
    expect(html).toContain("font-size:calc(min(100cqw / 120, 100cqh / 66) * 0.98)");
    expect(html).not.toContain("opacity");
  });

  it("throws for an unregistered file", () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() =>
      // @ts-expect-error — exercising the runtime guard
      render(<AsciiRendering fileName="missing.txt" />)
    ).toThrow("Unknown ASCII file: missing.txt");
  });
});
