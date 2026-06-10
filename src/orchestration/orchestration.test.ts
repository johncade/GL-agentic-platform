import { describe, expect, test } from "bun:test";
import { runEvaluation } from "./evaluator";
import { FindingsStore } from "./findings-store";
import { routeIntent } from "./intent-router";
import { MemoryService } from "./memory";
import { planWorkflow } from "./workflow-planner";

describe("Orchestration core", () => {
  test("intent router classifies cloud and AI requests", () => {
    expect(routeIntent("analyze our AWS CUR spend")).toBe("cloud_cost_analysis");
    expect(routeIntent("show tokenomics for openai")).toBe("ai_tokenomics");
    expect(routeIntent("generate executive summary report")).toBe("executive_report");
    expect(routeIntent("detect cost anomaly spike")).toBe("anomaly_check");
  });

  test("workflow planner produces phases per intent", () => {
    const plan = planWorkflow("cloud_cost_analysis", "client-acme", "run-001");
    expect(plan.phases.length).toBeGreaterThanOrEqual(2);
    expect(plan.phases[0]?.agentId).toBe("cur-ingestion");
  });

  test("findings store persists validated findings", () => {
    const store = new FindingsStore();
    store.add({
      findingId: "f-1",
      clientId: "client-acme",
      agentId: "test",
      type: "optimization",
      severity: "low",
      title: "Test",
      description: "Test finding description here",
      autonomyTier: "advisory",
      createdAt: new Date().toISOString(),
    });
    expect(store.count("client-acme")).toBe(1);
  });

  test("memory service tracks client context and feedback", () => {
    const memory = new MemoryService();
    memory.setClientContext({
      clientId: "client-acme",
      approvedModels: ["gpt-4o-mini", "claude-sonnet-4-20250514"],
    });
    expect(memory.getClientContext("client-acme")?.approvedModels?.length).toBe(2);
    memory.recordFeedback({
      runId: "run-1",
      score: 0.9,
      dimension: "provenance",
      createdAt: new Date().toISOString(),
    });
    expect(memory.averageScore("provenance")).toBeCloseTo(0.9);
  });

  test("evaluator scores provenance on findings", () => {
    const result = runEvaluation("run-1", [
      {
        findingId: "f-1",
        clientId: "c",
        agentId: "a",
        type: "waste",
        severity: "medium",
        title: "Waste",
        description: "Unattached volume wasting money monthly",
        estimatedMonthlySavingsUsd: 32,
        evidence: { queryId: "cur-waste-1", source: "cur", rawValue: 32 },
        autonomyTier: "advisory",
        createdAt: new Date().toISOString(),
      },
    ]);
    expect(result.overallPassed).toBe(true);
  });
});
