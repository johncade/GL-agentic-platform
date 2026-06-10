import { join } from "node:path";
import { runCloudCostAnalyst } from "@/agents/cloud-cost-analyst";
import { generateExecutiveNarrative } from "@/agents/executive-narrative";
import { mergeFindings, runTokenomicsAnalyst } from "@/agents/tokenomics-analyst";
import { importAiUsageCsv } from "@/ingestion/ai-usage/csv-import";
import { AiUsageStore } from "@/ingestion/ai-usage/store";
import { ingestCurJsonFile } from "@/ingestion/cur/ingest";
import { CurStore } from "@/ingestion/cur/store";
import { runEvaluation } from "@/orchestration/evaluator";
import { FindingsStore } from "@/orchestration/findings-store";
import { MemoryService } from "@/orchestration/memory";
import { planWorkflow } from "@/orchestration/workflow-planner";

export interface MonthlyReportResult {
  clientId: string;
  runId: string;
  findingsCount: number;
  report: ReturnType<typeof generateExecutiveNarrative>;
  evalPassed: boolean;
}

export async function runMonthlyReport(
  clientId: string,
  options: {
    curFixturePath?: string;
    aiUsageCsvPath?: string;
    runId?: string;
  } = {},
): Promise<MonthlyReportResult> {
  const runId = options.runId ?? `run-${Date.now()}`;
  const root = join(import.meta.dir, "../..");

  const curPath = options.curFixturePath ?? join(root, "fixtures/cur/sample-cur.json");
  const aiPath = options.aiUsageCsvPath ?? join(root, "fixtures/ai-usage/sample-usage.csv");

  const curStore = new CurStore();
  const aiStore = new AiUsageStore();
  const findingsStore = new FindingsStore();
  const memory = new MemoryService();

  memory.setClientContext({ clientId });
  planWorkflow("executive_report", clientId, runId);

  await ingestCurJsonFile(curPath, curStore);
  await importAiUsageCsv(aiPath, aiStore);

  const cloudFindings = runCloudCostAnalyst(clientId, curStore);
  const aiFindings = runTokenomicsAnalyst(clientId, aiStore);
  const allFindings = mergeFindings(cloudFindings, aiFindings);

  findingsStore.addMany(allFindings);
  memory.recordRun({
    runId,
    clientId,
    queryIds: allFindings.map((f) => f.evidence?.queryId ?? "").filter(Boolean),
    startedAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  });

  const report = generateExecutiveNarrative(clientId, allFindings);
  const evalResult = runEvaluation(runId, allFindings);

  return {
    clientId,
    runId,
    findingsCount: allFindings.length,
    report,
    evalPassed: evalResult.overallPassed,
  };
}
