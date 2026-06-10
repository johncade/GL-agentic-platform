import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { runCloudCostAnalyst } from "@/agents/cloud-cost-analyst";
import { generateExecutiveNarrative } from "@/agents/executive-narrative";
import { ingestCurJsonFile } from "@/ingestion/cur/ingest";
import { CurStore } from "@/ingestion/cur/store";
import {
  type EvalResult,
  type EvalScore,
  evaluateNarrativeProvenance,
  runEvaluation,
} from "@/orchestration/evaluator";
import type { Finding } from "@/schemas/finding";

export interface CloudFinOpsPilotOptions {
  curFixturePath?: string;
  outputDir?: string;
  runId?: string;
}

export interface CloudFinOpsEvidencePack {
  clientId: string;
  runId: string;
  generatedAt: string;
  sourceData: {
    curPath: string;
    curRecordsIngested: number;
  };
  queryIds: string[];
  findings: Finding[];
  evaluation: EvalResult & {
    narrativeProvenance: EvalScore;
  };
  phase1EntryGate: {
    requiredInput: string[];
    requiredOutput: string[];
  };
}

export interface CloudFinOpsPilotResult {
  clientId: string;
  runId: string;
  outputDir: string;
  reportPath: string;
  evidencePath: string;
  findingsPath: string;
  findingsCount: number;
  evalPassed: boolean;
  evidence: CloudFinOpsEvidencePack;
}

export async function runCloudFinOpsPilotPacket(
  clientId: string,
  options: CloudFinOpsPilotOptions = {},
): Promise<CloudFinOpsPilotResult> {
  const runId = options.runId ?? `phase1-${Date.now()}`;
  const root = join(import.meta.dir, "../..");
  const curPath = options.curFixturePath ?? join(root, "fixtures/cur/sample-cur.json");
  const outputDir = options.outputDir ?? join(root, "dist/reports", clientId, runId);

  const curStore = new CurStore();
  const curRecordsIngested = await ingestCurJsonFile(curPath, curStore);
  const findings = runCloudCostAnalyst(clientId, curStore);
  const report = generateExecutiveNarrative(clientId, findings);
  const evalResult = runEvaluation(runId, findings);
  const narrativeProvenance = evaluateNarrativeProvenance(report, findings);

  const evidence: CloudFinOpsEvidencePack = {
    clientId,
    runId,
    generatedAt: report.generatedAt,
    sourceData: {
      curPath,
      curRecordsIngested,
    },
    queryIds: report.provenanceIds,
    findings,
    evaluation: {
      ...evalResult,
      narrativeProvenance,
      overallPassed: evalResult.overallPassed && narrativeProvenance.passed,
    },
    phase1EntryGate: {
      requiredInput: [
        "AWS CUR 2.0 data from a local fixture path or S3 export",
        "billing period and client ID",
        "tagging/account context to explain top cost drivers",
        "consultant reviewer for client-facing narrative output",
      ],
      requiredOutput: [
        "monthly executive cloud cost narrative",
        "cost-driver and optimization findings with provenance IDs",
        "Markdown report output suitable for consultant review",
        "evidence references that trace dollar figures to source data",
      ],
    },
  };

  await mkdir(outputDir, { recursive: true });

  const reportPath = join(outputDir, "executive-cloud-cost-report.md");
  const evidencePath = join(outputDir, "evidence-pack.json");
  const findingsPath = join(outputDir, "findings.json");

  await writeFile(reportPath, renderConsultantReport(report.markdown, evidence), "utf-8");
  await writeFile(evidencePath, `${JSON.stringify(evidence, null, 2)}\n`, "utf-8");
  await writeFile(findingsPath, `${JSON.stringify(findings, null, 2)}\n`, "utf-8");

  return {
    clientId,
    runId,
    outputDir,
    reportPath,
    evidencePath,
    findingsPath,
    findingsCount: findings.length,
    evalPassed: evidence.evaluation.overallPassed,
    evidence,
  };
}

function renderConsultantReport(markdown: string, evidence: CloudFinOpsEvidencePack): string {
  return [
    markdown,
    "",
    "## Consultant Review Gate",
    "- Confirm top cost drivers match client context before delivery.",
    "- Validate savings estimates and owners before committing client-facing actions.",
    "- Use the evidence pack for source query IDs and evaluation results.",
    "",
    "## Evidence References",
    `- CUR source: ${evidence.sourceData.curPath}`,
    `- CUR records ingested: ${evidence.sourceData.curRecordsIngested}`,
    ...evidence.queryIds.map((id) => `- ${id}`),
  ].join("\n");
}
