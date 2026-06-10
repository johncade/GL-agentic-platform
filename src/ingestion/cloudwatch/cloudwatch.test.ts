import { describe, expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  anomaliesToFindings,
  correlateWithMetrics,
  createAlertPayload,
} from "@/agents/anomaly-agent";
import { calculateGpuEsr } from "@/finops/gpu-esr";
import { detectSpendAnomalies } from "./anomaly";
import { CloudWatchStore } from "./store";

const FIXTURE = join(import.meta.dir, "../../../fixtures/cloudwatch/daily-spend.json");

describe("US-007 Anomaly Detection", () => {
  test("AC-007.1: detects injected spend spike", async () => {
    const raw = JSON.parse(await readFile(FIXTURE, "utf-8"));
    const store = new CloudWatchStore();
    store.load(raw);
    const series = store.getSeries("client-acme", "DailySpendUsd");
    expect(series).toBeDefined();
    if (!series) throw new Error("expected DailySpendUsd series");
    const anomalies = detectSpendAnomalies(series);
    expect(anomalies.length).toBeGreaterThanOrEqual(1);
    expect(anomalies[0]?.date).toBe("2025-05-04");
    expect(anomalies[0]?.severity).toBe("critical");
  });

  test("AC-007.2: creates alert payload with provenance", async () => {
    const raw = JSON.parse(await readFile(FIXTURE, "utf-8"));
    const anomalies = detectSpendAnomalies(raw);
    const findings = anomaliesToFindings("client-acme", anomalies);
    const alert = createAlertPayload("client-acme", findings);
    expect(alert.summary).toContain("Spend anomaly");
    expect(alert.provenanceIds.length).toBeGreaterThan(0);
    expect(alert.recommendedSteps.length).toBeGreaterThanOrEqual(3);
  });

  test("AC-007.3: correlates metric context with anomaly date", async () => {
    const raw = JSON.parse(await readFile(FIXTURE, "utf-8"));
    const ctx = correlateWithMetrics(raw, "2025-05-04");
    expect(ctx).toBe("DailySpendUsd=450");
  });
});

describe("GPU ESR", () => {
  test("calculates effective savings rate", () => {
    const result = calculateGpuEsr("client-acme", {
      onDemandCostUsd: 1000,
      actualCostUsd: 700,
      gpuHours: 100,
      utilizationPercent: 65,
    });
    expect(result.effectiveSavingsRate).toBeCloseTo(0.3);
    expect(result.effectiveSavingsUsd).toBe(300);
    expect(result.costPerGpuHour).toBe(7);
  });
});
