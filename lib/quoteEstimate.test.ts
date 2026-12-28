import { describe, expect, it } from "vitest";
import {
  budgetFit,
  buildQuote,
  formatEuroRange,
  packageFor,
  parseQuoteLead,
  quoteLeadMessage,
  stepPath,
} from "./quoteEstimate";

describe("package bands", () => {
  it("prices a small DDT project at the floor monthly fee", () => {
    expect(packageFor("ddt", "low", "cloud")).toEqual({
      min: 3000,
      max: 7000,
      monthly: 200,
    });
  });

  it("adds the on-site uplift without changing the cloud band", () => {
    expect(packageFor("ddt", "low", "onPrem")).toEqual({
      min: 7000,
      max: 15000,
      monthly: 350,
    });
  });

  it("keeps job tracking on the cloud band even if a deployment is sent", () => {
    expect(packageFor("job", "low", "onPrem").min).toBe(7000);
  });
});

describe("budget fit", () => {
  it("marks an adjacent lower band as below the package", () => {
    expect(budgetFit({ min: 7000, max: 15000 }, "band3")).toBe("below");
  });

  it("marks a higher budget as room above a small package", () => {
    expect(budgetFit({ min: 3000, max: 7000 }, "over15")).toBe("above");
  });

  it("treats an undefined budget as unknown", () => {
    expect(budgetFit({ min: 3000, max: 7000 }, "unknown")).toBe("unknown");
  });
});

describe("buildQuote", () => {
  it("returns a priced DDT estimate when the budget sits in the band", () => {
    const quote = buildQuote({
      problem: "ddt",
      volume: "low",
      headcount: "to30",
      deployment: "cloud",
      budget: "band3",
    });
    expect(quote).toMatchObject({
      outcome: "estimate",
      setup: { min: 3000, max: 7000 },
      monthly: 200,
      fit: "aligned",
    });
    expect(quote && quote.outcome === "estimate" ? quote.pilot : undefined).toBeUndefined();
  });

  it("offers the lower-volume pilot when the stated budget misses a larger package", () => {
    const quote = buildQuote({
      problem: "ddt",
      volume: "high",
      headcount: "to30",
      deployment: "cloud",
      budget: "band7",
    });
    expect(quote).toMatchObject({
      outcome: "estimate",
      fit: "below",
      pilot: { min: 3000, max: 7000, monthly: 200 },
    });
  });

  it("skips the pilot when even the small package is over the budget", () => {
    const quote = buildQuote({
      problem: "ddt",
      volume: "low",
      headcount: "to10",
      deployment: "cloud",
      budget: "under3",
    });
    expect(quote).toMatchObject({ outcome: "estimate", fit: "below", guide: expect.stringContaining("/blog/") });
    expect(quote && quote.outcome === "estimate" ? quote.pilot : undefined).toBeUndefined();
  });

  it("sends companies over 80 people to a manual review", () => {
    expect(
      buildQuote({ problem: "quotes", volume: "mid", headcount: "over80", deployment: "cloud" }),
    ).toEqual({
      outcome: "manual",
      reason: "headcount",
      guide: "/blog/software-preventivi-lavorazioni-meccaniche",
    });
  });

  it("does not price a free-text problem", () => {
    expect(buildQuote({ problem: "other", note: "Registri di collaudo in officina" })).toEqual({
      outcome: "manual",
      reason: "other",
    });
  });
});

describe("stepPath", () => {
  it("asks where the documents live for DDT and skips that question for jobs", () => {
    expect(stepPath({ problem: "ddt" })).toEqual([
      "problem",
      "volume",
      "headcount",
      "deployment",
      "estimate",
      "budget",
      "contact",
      "done",
    ]);
    expect(stepPath({ problem: "job" })).not.toContain("deployment");
  });

  it("drops the price steps for a problem outside the packages", () => {
    expect(stepPath({ problem: "other" })).toEqual(["problem", "note", "contact", "done"]);
  });
});

describe("parseQuoteLead", () => {
  const priced = {
    name: "Anna",
    company: "Officina Bianchi",
    phone: "+39 333 1112233",
    problem: "ddt",
    volume: "low",
    headcount: "to30",
    deployment: "cloud",
    budget: "band3",
  };

  it("accepts a phone lead and keeps the email optional", () => {
    const lead = parseQuoteLead(priced);
    expect(lead?.phone).toBe("+39 333 1112233");
    expect(lead?.email).toBeUndefined();
    expect(lead?.result).toMatchObject({ fit: "aligned", monthly: 200 });
  });

  it("rejects a priced lead with no phone", () => {
    expect(parseQuoteLead({ ...priced, phone: "" })).toBeUndefined();
  });

  it("accepts a below-budget lead that leaves only an email", () => {
    const lead = parseQuoteLead({
      ...priced,
      phone: "",
      email: "Anna@Bianchi.it",
      budget: "under3",
    });
    expect(lead?.email).toBe("anna@bianchi.it");
    expect(lead?.result).toMatchObject({ fit: "below" });
  });

  it("rejects an email that would send the reply to another address", () => {
    expect(parseQuoteLead({ ...priced, email: "anna,altro@bianchi.it" })).toBeUndefined();
  });

  it("rejects a below-budget lead with neither phone nor email", () => {
    expect(parseQuoteLead({ ...priced, phone: "", email: "", budget: "under3" })).toBeUndefined();
  });
});

describe("quoteLeadMessage", () => {
  it("puts the range and the company in the note Francesco receives", () => {
    const lead = parseQuoteLead({
      name: "Anna",
      company: "Officina Bianchi",
      phone: "3331112233",
      problem: "ddt",
      volume: "low",
      headcount: "to30",
      deployment: "cloud",
      budget: "band3",
    });
    const message = quoteLeadMessage(lead!, "http://localhost:3091/lp/ordini-ddt");
    expect(message.subject).toBe("Stima landing — Officina Bianchi");
    expect(message.text).toContain(formatEuroRange({ min: 3000, max: 7000 }, "it"));
    expect(message.text).toContain("Budget nella fascia");
    expect(message.replyTo).toBe("frasma@frasma.org");
  });
});
