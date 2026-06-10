import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { runCloudCostAnalyst } from "@/agents/cloud-cost-analyst";
import { generateExecutiveNarrative } from "@/agents/executive-narrative";
import { ingestCurJsonFile } from "@/ingestion/cur/ingest";
import { CurStore } from "@/ingestion/cur/store";
import { evaluateNarrativeProvenance, runEvaluation } from "@/orchestration/evaluator";

const FIXTURE = join(import.meta.dir, "../../fixtures/cur/sample-cur.json");

describe("Agent eval pipeline", () => {
  test("fixture run passes provenance and actionability evals", async () => {
    const store = new CurStore();
    await ingestCurJsonFile(FIXTURE, store);
    const findings = runCloudCostAnalyst("client-acme", store);
    const result = runEvaluation("eval-test", findings);
    expect(result.overallPassed).toBe(true);

    const report = generateExecutiveNarrative("client-acme", findings);
    const narrativeEval = evaluateNarrativeProvenance(report, findings);
    expect(narrativeEval.passed).toBe(true);
  });
});
