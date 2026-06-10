import type { Intent } from "./intent-router";

export interface WorkflowPhase {
  id: string;
  name: string;
  agentId: string;
  doneCondition: string;
}

export interface WorkflowPlan {
  intent: Intent;
  clientId: string;
  runId: string;
  phases: WorkflowPhase[];
}

export function planWorkflow(intent: Intent, clientId: string, runId: string): WorkflowPlan {
  const phaseMap: Partial<Record<Intent, WorkflowPhase[]>> = {
    cloud_cost_analysis: [
      {
        id: "ingest-cur",
        name: "Ingest CUR data",
        agentId: "cur-ingestion",
        doneCondition: "CUR store loaded",
      },
      {
        id: "analyze",
        name: "Cloud cost analysis",
        agentId: "cloud-cost-analyst",
        doneCondition: "Findings written",
      },
    ],
    ai_tokenomics: [
      {
        id: "ingest-ai",
        name: "Ingest AI usage",
        agentId: "ai-usage-ingestion",
        doneCondition: "AI usage store loaded",
      },
      {
        id: "tokenomics",
        name: "Tokenomics analysis",
        agentId: "tokenomics-analyst",
        doneCondition: "Findings written",
      },
    ],
    executive_report: [
      {
        id: "analyze",
        name: "Gather findings",
        agentId: "cloud-cost-analyst",
        doneCondition: "Findings available",
      },
      {
        id: "narrative",
        name: "Generate narrative",
        agentId: "executive-narrative",
        doneCondition: "Report generated",
      },
    ],
    anomaly_check: [
      {
        id: "ingest-metrics",
        name: "Load spend series",
        agentId: "cloudwatch-ingestion",
        doneCondition: "Metrics loaded",
      },
      {
        id: "detect",
        name: "Anomaly detection",
        agentId: "anomaly-agent",
        doneCondition: "Anomalies flagged",
      },
    ],
    assessment: [
      {
        id: "assess",
        name: "Run maturity assessment",
        agentId: "assessment-agent",
        doneCondition: "Assessment rendered",
      },
    ],
  };

  return {
    intent,
    clientId,
    runId,
    phases: phaseMap[intent] ?? [
      {
        id: "unknown",
        name: "Unhandled intent",
        agentId: "none",
        doneCondition: "Manual routing required",
      },
    ],
  };
}
