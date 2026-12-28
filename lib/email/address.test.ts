import { describe, expect, it } from "vitest";
import { isPlainMailbox } from "./address";

describe("isPlainMailbox", () => {
  it.each([
    "anna@bianchi.it",
    "Anna.Rossi@Bianchi.IT",
    "anna.rossi+ddt@ufficio.officina-bianchi.it",
    "ordini_2026@bianchi.co.uk",
    "o'brien@example.com",
    "rossi&figli@example.com",
    "a@b.it",
    "123@163.com",
    "info@3b.example",
    "-anna-@example.com",
    "info@officina.technology",
    "info@xn--societ-nta.it",
    "info@società.it",
    "jörg@example.com",
    "почта@пример.рф",
  ])("accepts %s", (email) => {
    expect(isPlainMailbox(email)).toBe(true);
  });

  it.each([
    "",
    "anna",
    "anna@bianchi",
    "@bianchi.it",
    "anna@@bianchi.it",
    "anna rossi@bianchi.it",
    // More than one address, or a name around it.
    "anna,altro@bianchi.it",
    "anna;altro@bianchi.it",
    "anna@bianchi.it,altro.it",
    "gruppo:altro@bianchi.it;",
    "<altro@bianchi.it>",
    '"anna"<altro@bianchi.it>',
    "anna(nota)@bianchi.it",
    "anna\\b@bianchi.it",
    // Stray dots and hyphens.
    ".anna@bianchi.it",
    "anna.@bianchi.it",
    "anna..rossi@bianchi.it",
    "anna@.bianchi.it",
    "anna@bianchi..it",
    "anna@bianchi.it.",
    "anna@-bianchi.it",
    "anna@bianchi-.it",
    // Not a mail domain.
    "anna@[192.0.2.1]",
    "anna@192.0.2.1",
    "anna@bianchi.it/contatti",
    "anna@bianchi.i",
    // Line breaks and invisible characters.
    "anna@bianchi.it\n",
    "anna@bianchi.it\r\nBcc: altro@bianchi.it",
    "anna\u200B@bianchi.it",
  ])("rejects %j", (email) => {
    expect(isPlainMailbox(email)).toBe(false);
  });

  it("stays fast on long malformed input", () => {
    const started = performance.now();
    expect(isPlainMailbox(`${"a.".repeat(20_000)}@`)).toBe(false);
    expect(isPlainMailbox(`a@${"a-".repeat(20_000)}`)).toBe(false);
    expect(performance.now() - started).toBeLessThan(1000);
  });
});
