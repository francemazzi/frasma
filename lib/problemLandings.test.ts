import { describe, expect, it } from "vitest";
import { PROBLEM_LANDINGS, problemLandingBySlug } from "./problemLandings";
import { PROBLEMS } from "./quoteEstimate";

describe("problem landings", () => {
  it("covers every priced problem once", () => {
    const problems = PROBLEM_LANDINGS.map((landing) => landing.problem);
    expect(new Set(problems).size).toBe(problems.length);
    for (const problem of PROBLEMS) {
      if (problem === "other") continue;
      expect(problems).toContain(problem);
    }
  });

  it("keeps the existing DDT campaign URL", () => {
    expect(problemLandingBySlug("ordini-ddt")?.problem).toBe("ddt");
    expect(problemLandingBySlug("sconosciuto")).toBeUndefined();
  });
});
