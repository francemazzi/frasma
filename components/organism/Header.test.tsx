import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../lib/i18n/context";
import Header from "./Header";

const hrefs = (props: Parameters<typeof Header>[0] = {}) =>
  [
    ...renderToStaticMarkup(
      <LanguageProvider>
        <Header {...props} />
      </LanguageProvider>,
    ).matchAll(/href="([^"]+)"/g),
  ].map((match) => match[1]);

describe("site header", () => {
  it("sends inner pages back to the homepage sections", () => {
    expect(hrefs()).toEqual(expect.arrayContaining(["/servizi", "/#casi-studio", "/#metodo", "/raccontami"]));
  });

  it("keeps section links on the page when it is the homepage", () => {
    const links = hrefs({ home: true });
    expect(links).toEqual(expect.arrayContaining(["#casi-studio", "#metodo"]));
    expect(links).not.toContain("/#casi-studio");
  });

  it("does not link the form page to itself", () => {
    expect(hrefs({ cta: false })).not.toContain("/raccontami");
  });
});
