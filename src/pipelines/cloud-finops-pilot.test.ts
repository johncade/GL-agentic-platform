import { describe, expect, test } from "bun:test";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runCloudFinOpsPilotPacket } from "./cloud-finops-pilot";

describe("Cloud FinOps pilot packet", () => {
  test("creates a consultant-reviewable report and evidence pack", async () => {
    const outputDir = await mkdtemp(join(tmpdir(), "cloud-finops-pilot-"));
    const result = await runCloudFinOpsPilotPacket("client-acme", {
      outputDir,
      runId: "phase1-test-run",
    });

    expect(result.findingsCount).toBeGreaterThan(0);
    expect(result.evalPassed).toBe(true);

    const report = await readFile(result.reportPath, "utf-8");
    expect(report).toContain("Executive Cost Summary");
    expect(report).toContain("Consultant Review Gate");
    expect(report).toContain("Evidence References");

    const evidence = JSON.parse(await readFile(result.evidencePath, "utf-8"));
    expect(evidence.clientId).toBe("client-acme");
    expect(evidence.queryIds.length).toBeGreaterThan(0);
    expect(evidence.evaluation.overallPassed).toBe(true);
    expect(evidence.phase1EntryGate.requiredOutput).toContain(
      "monthly executive cloud cost narrative",
    );

    const findings = JSON.parse(await readFile(result.findingsPath, "utf-8"));
    expect(findings.length).toBe(result.findingsCount);
  });
});
