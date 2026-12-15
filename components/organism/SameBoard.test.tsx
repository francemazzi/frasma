import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../lib/i18n/context";
import SameBoard from "./SameBoard";

describe("SameBoard", () => {
  it("explains that clients follow the same Kanban from the four assistants", () => {
    const html = renderToStaticMarkup(
      <LanguageProvider>
        <SameBoard />
      </LanguageProvider>,
    );

    expect(html).toContain("Lo stesso Kanban dentro Cursor, Claude, ChatGPT e Grok");
    expect(html).toContain("I clienti seguono gli sviluppi");
    expect(html).toContain("Cursor");
    expect(html).toContain("Claude");
    expect(html).toContain("ChatGPT");
    expect(html).toContain("Grok");
    expect(html).toContain('href="https://app.frasma.org/mcp"');
    expect(html.match(/<svg/g)?.length).toBe(4);
  });
});
