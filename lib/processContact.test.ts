import { describe, expect, it } from "vitest";
import { mailtoHref, whatsappHrefFromText } from "./contact";
import { buildProcessContactMessage } from "./processContact";

const draft = {
  name: "Giulia Neri",
  clientEmail: "giulia@officina.it",
  company: "Officina Neri",
  role: "Responsabile",
  process: "Copiamo le righe degli ordini PDF nel gestionale.",
  systems: "Excel e Mago",
  volume: "40 ordini a settimana",
};

describe("buildProcessContactMessage", () => {
  it("puts the written process into the Italian message", () => {
    const message = buildProcessContactMessage(draft, "it");

    expect(message.subject).toBe("Processo da valutare — Giulia Neri — Officina Neri");
    expect(message.text).toContain("Giulia Neri");
    expect(message.text).toContain("giulia@officina.it");
    expect(message.text).toContain("Officina Neri");
    expect(message.text).toContain("Copiamo le righe degli ordini PDF nel gestionale.");
    expect(message.text).toContain("Excel e Mago");
    expect(message.text).toContain("40 ordini a settimana");
  });

  it("prepares the same facts for WhatsApp and email", () => {
    const message = buildProcessContactMessage(draft, "it");
    const whatsapp = whatsappHrefFromText(message.text);
    const email = mailtoHref(message.subject, message.text);

    expect(whatsapp).toContain("https://wa.me/393793671312?text=");
    expect(decodeURIComponent(whatsapp.split("text=")[1] ?? "")).toContain(
      "Copiamo le righe degli ordini PDF nel gestionale.",
    );
    expect(email.startsWith("mailto:frasma@frasma.org?")).toBe(true);
    expect(decodeURIComponent(email)).toContain("giulia@officina.it");
  });
});
