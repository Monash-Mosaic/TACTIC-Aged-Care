import { render, screen } from "@testing-library/react";

import { AuthorPortrait } from "@/components/sections/author-portrait";

// The real ShaderEffect needs WebGPU, which jsdom does not provide. The package is also
// ESM-only, so Jest cannot resolve it: mock it virtually.
const shaderEffect = jest.fn();

jest.mock(
  "@figma/expressive-components",
  () => ({
    ShaderEffect: (props: { children: React.ReactNode }) => {
      shaderEffect(props);
      return <div data-testid="shader-effect">{props.children}</div>;
    },
  }),
  { virtual: true }
);

describe("AuthorPortrait", () => {
  beforeEach(() => {
    shaderEffect.mockClear();
  });

  it("renders the portrait image inside the shader effect", () => {
    render(<AuthorPortrait src="/images/about/author-portrait.png" alt="Portrait of the author" />);

    const image = screen.getByRole("img", { name: "Portrait of the author" });
    expect(image).toHaveAttribute("src", "/images/about/author-portrait.png");
    expect(screen.getByTestId("shader-effect")).toContainElement(image);
  });

  it("passes the dither shader with the design parameters", () => {
    render(<AuthorPortrait src="/portrait.png" alt="Portrait" />);

    const { shaders } = shaderEffect.mock.calls[0][0];
    expect(shaders).toHaveLength(1);
    expect(shaders[0]).toMatchObject({
      setup: expect.any(Function),
      render: expect.any(Function),
      manifest: { name: "Dither" },
      params: {
        algorithm: "Bayer 16x16",
        levels: 2,
        mono: true,
        brightness: 77,
        pixelSize: 4,
      },
    });
  });
});
