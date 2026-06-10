import { join } from "node:path";
import { runCloudCostAnalyst } from "@/agents/cloud-cost-analyst";
import { generateExecutiveNarrative } from "@/agents/executive-narrative";
import { ingestCurJsonFile } from "@/ingestion/cur/ingest";
import { CurStore } from "@/ingestion/cur/store";
import { evaluateNarrativeProvenance, runEvaluation } from "@/orchestration/evaluator";

async function main() {
  const curPath = join(import.meta.dir, "../../fixtures/cur/sample-cur.json");
  const store = new CurStore();
  await ingestCurJsonFile(curPath, store);

  const findings = runCloudCostAnalyst("client-acme", store);
  const evalResult = runEvaluation("eval-run-001", findings);
  const report = generateExecutiveNarrative("client-acme", findings);
  const narrativeEval = evaluateNarrativeProvenance(report, findings);

  console.log("=== Agent Eval Pipeline ===");
  console.log(`Findings: ${findings.length}`);
  console.log(`Overall passed: ${evalResult.overallPassed}`);
  for (const s of evalResult.scores) {
    console.log(`  ${s.dimension}: ${s.score.toFixed(2)} — ${s.details}`);
  }
  console.log(`Narrative provenance: ${narrativeEval.passed ? "PASS" : "FAIL"}`);
  process.exit(evalResult.overallPassed && narrativeEval.passed ? 0 : 1);
}

main();
