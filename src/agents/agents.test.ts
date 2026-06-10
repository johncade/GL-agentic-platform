import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { ingestCurJsonFile } from "@/ingestion/cur/ingest";
import { CurStore } from "@/ingestion/cur/store";
import { runCloudCostAnalyst } from "./cloud-cost-analyst";
import { generateExecutiveNarrative, validateNarrativeProvenance } from "./executive-narrative";

const FIXTURE = join(import.meta.dir, "../../fixtures/cur/sample-cur.json");

describe("US-003 Cloud Cost Analyst", () => {
  test("AC-003.1: produces top cost drivers with provenance", async () => {
    const store = new CurStore();
    await ingestCurJsonFile(FIXTURE, store);
    const findings = runCloudCostAnalyst("client-acme", store);
    expect(findings.length).toBeGreaterThanOrEqual(2);
    for (const f of findings) {
      expect(f.evidence?.queryId).toBeDefined();
    }
    const ec2 = findings.find((f) => f.title.includes("Elastic Compute Cloud"));
    expect(ec2).toBeDefined();
  });

  test("AC-003.2: detects waste from fixtures", async () => {
    const store = new CurStore();
    await ingestCurJsonFile(FIXTURE, store);
    const findings = runCloudCostAnalyst("client-acme", store);
    const waste = findings.filter((f) => f.type === "waste");
    expect(waste.length).toBeGreaterThanOrEqual(1);
    expect(waste[0]?.estimatedMonthlySavingsUsd).toBe(32);
  });

  test("AC-003.3: dollar amounts have queryId evidence", async () => {
    const store = new CurStore();
    await ingestCurJsonFile(FIXTURE, store);
    const findings = runCloudCostAnalyst("client-acme", store);
    for (const f of findings.filter((x) => x.evidence?.rawValue != null)) {
      expect(f.evidence?.queryId).toMatch(/^cur-/);
    }
  });
});

describe("US-004 Executive Narrative", () => {
  test("AC-004.1: report includes summary and opportunities", async () => {
    const store = new CurStore();
    await ingestCurJsonFile(FIXTURE, store);
    const findings = runCloudCostAnalyst("client-acme", store);
    const report = generateExecutiveNarrative("client-acme", findings);
    expect(report.markdown).toContain("Executive Cost Summary");
    expect(report.markdown).toContain("Top Opportunities");
  });

  test("AC-004.2: figures map to finding queryIds", async () => {
    const store = new CurStore();
    await ingestCurJsonFile(FIXTURE, store);
    const findings = runCloudCostAnalyst("client-acme", store);
    const report = generateExecutiveNarrative("client-acme", findings);
    expect(validateNarrativeProvenance(report, findings)).toBe(true);
  });

  test("AC-004.3: markdown includes timestamp and client id", async () => {
    const store = new CurStore();
    await ingestCurJsonFile(FIXTURE, store);
    const findings = runCloudCostAnalyst("client-acme", store);
    const report = generateExecutiveNarrative("client-acme", findings);
    expect(report.clientId).toBe("client-acme");
    expect(report.generatedAt).toBeTruthy();
    expect(report.markdown).toContain("client-acme");
  });
});
