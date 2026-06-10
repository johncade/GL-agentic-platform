import type { CurStore } from "@/ingestion/cur/store";
import type { Finding } from "@/schemas/finding";

export function runCloudCostAnalyst(clientId: string, store: CurStore): Finding[] {
  const findings: Finding[] = [];
  const now = new Date().toISOString();

  const topServices = store.topServicesByCost(clientId, 10);
  for (const svc of topServices) {
    findings.push({
      findingId: `finding-cost-driver-${svc.queryId}`,
      clientId,
      agentId: "cloud-cost-analyst",
      type: "optimization",
      severity: svc.totalCostUsd > 100 ? "high" : "medium",
      title: `Top cost driver: ${svc.service}`,
      description: `${svc.service} accounts for $${svc.totalCostUsd.toFixed(2)} in the billing period.`,
      evidence: {
        queryId: svc.queryId,
        source: "cur-store",
        rawValue: svc.totalCostUsd,
      },
      autonomyTier: "advisory",
      createdAt: now,
    });
  }

  const waste = store.detectWaste(clientId);
  for (const w of waste) {
    findings.push({
      findingId: `finding-waste-${w.queryId}`,
      clientId,
      agentId: "cloud-cost-analyst",
      type: "waste",
      severity: "medium",
      title: `Waste detected: ${w.resourceId}`,
      description: w.reason,
      estimatedMonthlySavingsUsd: w.estimatedMonthlySavingsUsd,
      evidence: {
        queryId: w.queryId,
        source: "cur-store",
        rawValue: w.estimatedMonthlySavingsUsd,
      },
      autonomyTier: "advisory",
      createdAt: now,
    });
  }

  return findings;
}
