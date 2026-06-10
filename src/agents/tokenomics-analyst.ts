import type { AiUsageStore } from "@/ingestion/ai-usage/store";
import type { Finding } from "@/schemas/finding";

export function runTokenomicsAnalyst(clientId: string, store: AiUsageStore): Finding[] {
  const findings: Finding[] = [];
  const now = new Date().toISOString();

  const teams = store.costByTeam(clientId);
  for (const team of teams) {
    const costPer1kTokens =
      team.totalTokens > 0 ? (team.totalCostUsd / team.totalTokens) * 1000 : 0;
    findings.push({
      findingId: `finding-tokenomics-team-${team.queryId}`,
      clientId,
      agentId: "tokenomics-analyst",
      type: "tokenomics",
      severity: "info",
      title: `AI spend: ${team.team}`,
      description: `Team ${team.team}: $${team.totalCostUsd.toFixed(2)} across ${team.totalTokens} tokens ($${costPer1kTokens.toFixed(4)}/1k tokens).`,
      evidence: {
        queryId: team.queryId,
        source: "ai-usage-store",
        rawValue: team.totalCostUsd,
      },
      autonomyTier: "advisory",
      createdAt: now,
    });
  }

  const models = store.costByModel(clientId);
  if (models.length >= 2) {
    const [top, second] = models;
    if (top && second && top.totalCostUsd > second.totalCostUsd * 2) {
      findings.push({
        findingId: `finding-model-mix-${clientId}`,
        clientId,
        agentId: "tokenomics-analyst",
        type: "tokenomics",
        severity: "medium",
        title: "Model mix optimization opportunity",
        description: `${top.model} ($${top.totalCostUsd.toFixed(2)}) dominates spend vs ${second.model} ($${second.totalCostUsd.toFixed(2)}). Evaluate routing lower-complexity workloads to cost-efficient models.`,
        evidence: {
          queryId: top.queryId,
          source: "ai-usage-store",
          rawValue: top.totalCostUsd,
        },
        autonomyTier: "advisory",
        createdAt: now,
      });
    }
  }

  return findings;
}

export function mergeFindings(cloud: Finding[], ai: Finding[]): Finding[] {
  return [...cloud, ...ai].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}
