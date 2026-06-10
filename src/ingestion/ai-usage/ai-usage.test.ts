import { describe, expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { runTokenomicsAnalyst } from "@/agents/tokenomics-analyst";
import { importAiUsageCsv } from "./csv-import";
import { normalizeAnthropicUsage, normalizeOpenAiUsage, reconcileAttribution } from "./providers";
import { AiUsageStore } from "./store";

const CSV_FIXTURE = join(import.meta.dir, "../../../fixtures/ai-usage/sample-usage.csv");

describe("US-005 AI Usage Ingestion", () => {
  test("AC-005.1: CSV import passes Zod validation", async () => {
    const store = new AiUsageStore();
    const count = await importAiUsageCsv(CSV_FIXTURE, store);
    expect(count).toBe(3);
    const { total } = store.totalCost("client-acme");
    expect(total).toBeCloseTo(31.0, 2);
  });

  test("AC-005.2: provider connectors normalize to canonical schema", async () => {
    const openaiPath = join(import.meta.dir, "../../../fixtures/ai-usage/openai-usage.json");
    const anthropicPath = join(import.meta.dir, "../../../fixtures/ai-usage/anthropic-usage.json");
    const openaiRaw = JSON.parse(await readFile(openaiPath, "utf-8"));
    const anthropicRaw = JSON.parse(await readFile(anthropicPath, "utf-8"));

    const openai = normalizeOpenAiUsage(openaiRaw.data, "client-acme", "api-import");
    const anthropic = normalizeAnthropicUsage(anthropicRaw.data, "client-acme", "api-import");

    expect(openai[0]?.provider).toBe("openai");
    expect(openai[0]?.model).toBe("gpt-4o");
    expect(anthropic[0]?.provider).toBe("anthropic");
    expect(anthropic[0]?.cachedTokens).toBe(500);
  });

  test("AC-005.3: flags unattributed spend above 20%", () => {
    const { unattributedPercent, flagged } = reconcileAttribution(100, 70);
    expect(unattributedPercent).toBe(30);
    expect(flagged).toBe(true);

    const ok = reconcileAttribution(100, 90);
    expect(ok.flagged).toBe(false);
  });
});

describe("US-006 Tokenomics Analyst", () => {
  test("AC-006.1: computes cost per team with provenance", async () => {
    const store = new AiUsageStore();
    await importAiUsageCsv(CSV_FIXTURE, store);
    const findings = runTokenomicsAnalyst("client-acme", store);
    const platform = findings.find((f) => f.title.includes("platform-team"));
    expect(platform).toBeDefined();
    expect(platform?.evidence?.queryId).toMatch(/^ai-team-/);
  });

  test("AC-006.2: recommends model mix when dominant model detected", async () => {
    const store = new AiUsageStore();
    await importAiUsageCsv(CSV_FIXTURE, store);
    const findings = runTokenomicsAnalyst("client-acme", store);
    const mix = findings.find((f) => f.title.includes("Model mix"));
    expect(mix).toBeDefined();
  });

  test("AC-006.3: merge findings combines cloud and AI", async () => {
    const store = new AiUsageStore();
    await importAiUsageCsv(CSV_FIXTURE, store);
    const aiFindings = runTokenomicsAnalyst("client-acme", store);
    const cloudFindings = [
      {
        findingId: "f1",
        clientId: "client-acme",
        agentId: "cloud-cost-analyst",
        type: "optimization" as const,
        severity: "medium" as const,
        title: "Cloud",
        description: "d",
        createdAt: new Date().toISOString(),
      },
    ];
    const merged = [...cloudFindings, ...aiFindings];
    expect(merged.some((f) => f.type === "tokenomics")).toBe(true);
    expect(merged.some((f) => f.type === "optimization")).toBe(true);
  });
});
