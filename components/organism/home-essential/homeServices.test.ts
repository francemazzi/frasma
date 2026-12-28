import { describe, expect, it } from "vitest";
import { canonicalPath, knowledgeCatalog } from "../../../lib/knowledge";
import { HOME_PROBLEMS, HOME_SERVICE_IDS, TICKETING_HREF, WIKI_HREF } from "./homeServices";

describe("homepage service links", () => {
  const hrefs = new Set<string>([...HOME_PROBLEMS.map((item) => item.href), TICKETING_HREF, WIKI_HREF]);

  it("links exactly the services declared in the structured data", () => {
    const paths = HOME_SERVICE_IDS.map((id) => {
      const entry = knowledgeCatalog.entries.find((item) => item.id === id);
      expect(entry, id).toBeDefined();
      return canonicalPath(entry!);
    });
    expect([...hrefs].sort()).toEqual([...paths].sort());
  });

  it("never sends visitors to the non-indexed campaign pages", () => {
    hrefs.forEach((href) => expect(href.startsWith("/lp/")).toBe(false));
  });
});
