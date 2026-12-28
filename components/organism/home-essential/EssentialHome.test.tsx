import { existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../../lib/i18n/context";
import EssentialHome from "./EssentialHome";

const html = renderToStaticMarkup(
  <LanguageProvider>
    <EssentialHome />
  </LanguageProvider>,
);
const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);

describe("homepage", () => {
  // Other pages, the knowledge catalog and the MCP tools link to these.
  it.each(["come-funziona", "casi-studio", "metodo", "contatti", "contact", "finanza-agevolata"])(
    "keeps the #%s anchor once",
    (id) => {
      expect(html.split(` id="${id}"`).length - 1).toBe(1);
    },
  );

  it("links every case study in the server HTML", () => {
    expect(hrefs).toEqual(
      expect.arrayContaining([
        "/casi/documenti-erp-manifattura",
        "/casi/procedure-alimentari",
        "/casi/manutenzione-impianti",
        "/casi/operazioni-agri-food",
      ]),
    );
  });

  it("links only guides that exist", () => {
    const guides = hrefs.filter((href) => href.startsWith("/blog/"));
    expect(guides).toEqual(
      expect.arrayContaining(["/blog/distinta-base-solidworks", "/blog/iperammortamento-2026"]),
    );
    guides.forEach((href) => {
      expect(existsSync(`content/blog/${href.replace("/blog/", "")}.md`), href).toBe(true);
    });
  });
});
