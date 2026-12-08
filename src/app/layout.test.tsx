import { renderToStaticMarkup } from "react-dom/server";

import RootLayout from "@/app/layout";

jest.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("RootLayout", () => {
  it("renders the header, page content, and footer in order on every page", () => {
    const html = renderToStaticMarkup(
      <RootLayout params={Promise.resolve({})}>
        <p>Page content</p>
      </RootLayout>
    );

    const header = html.indexOf("<header");
    const content = html.indexOf("Page content");
    const footer = html.indexOf("<footer");

    expect(header).toBeGreaterThan(-1);
    expect(content).toBeGreaterThan(header);
    expect(footer).toBeGreaterThan(content);
  });
});
