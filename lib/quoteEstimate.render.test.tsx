import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import QuoteEstimate from "../components/organism/home/QuoteEstimate";
import { LanguageProvider } from "./i18n/context";

describe("QuoteEstimate", () => {
  it("opens on the problem choice, before asking for a phone number", () => {
    const html = renderToStaticMarkup(
      <LanguageProvider>
        <QuoteEstimate />
      </LanguageProvider>,
    );
    expect(html).toContain("Calcola una stima");
    expect(html).toContain("DDT, ordini e bolle ricopiati nel gestionale");
    expect(html).toContain("Altro");
    expect(html).not.toContain("Telefono");
  });

  it("starts a problem landing on that problem's volume question", () => {
    const html = renderToStaticMarkup(
      <LanguageProvider>
        <QuoteEstimate problem="job" />
      </LanguageProvider>,
    );
    expect(html).toContain("Quante commesse aperte?");
    expect(html).not.toContain("Qual è il problema principale?");
  });
});
