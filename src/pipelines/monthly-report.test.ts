import { describe, expect, test } from "bun:test";
import { runMonthlyReport } from "./monthly-report";

describe("Monthly report pipeline", () => {
  test("runs end-to-end with fixtures", async () => {
    const result = await runMonthlyReport("client-acme");
    expect(result.findingsCount).toBeGreaterThan(0);
    expect(result.report.markdown).toContain("Executive Cost Summary");
    expect(result.evalPassed).toBe(true);
  });
});
