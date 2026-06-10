import type { AiUsageRecord } from "@/schemas/ai-usage-record";

export interface TeamCostSummary {
  team: string;
  totalCostUsd: number;
  totalTokens: number;
  queryId: string;
}

export interface ModelCostSummary {
  model: string;
  totalCostUsd: number;
  requestCount: number;
  queryId: string;
}

export class AiUsageStore {
  private records: AiUsageRecord[] = [];

  load(records: AiUsageRecord[]): void {
    this.records = [...records];
  }

  totalCost(clientId: string): { total: number; queryId: string } {
    const filtered = this.records.filter((r) => r.clientId === clientId);
    const total = filtered.reduce((sum, r) => sum + r.costUsd, 0);
    return { total, queryId: `ai-total-${clientId}` };
  }

  costByTeam(clientId: string): TeamCostSummary[] {
    const filtered = this.records.filter((r) => r.clientId === clientId);
    const byTeam = new Map<string, { cost: number; tokens: number }>();

    for (const r of filtered) {
      const team = r.workspaceOrTeam ?? "unattributed";
      const existing = byTeam.get(team) ?? { cost: 0, tokens: 0 };
      const tokens = (r.inputTokens ?? 0) + (r.outputTokens ?? 0);
      byTeam.set(team, {
        cost: existing.cost + r.costUsd,
        tokens: existing.tokens + tokens,
      });
    }

    return [...byTeam.entries()].map(([team, data]) => ({
      team,
      totalCostUsd: data.cost,
      totalTokens: data.tokens,
      queryId: `ai-team-${clientId}-${team}`,
    }));
  }

  costByModel(clientId: string): ModelCostSummary[] {
    const filtered = this.records.filter((r) => r.clientId === clientId);
    const byModel = new Map<string, { cost: number; count: number }>();

    for (const r of filtered) {
      const existing = byModel.get(r.model) ?? { cost: 0, count: 0 };
      byModel.set(r.model, {
        cost: existing.cost + r.costUsd,
        count: existing.count + 1,
      });
    }

    return [...byModel.entries()]
      .map(([model, data]) => ({
        model,
        totalCostUsd: data.cost,
        requestCount: data.count,
        queryId: `ai-model-${clientId}-${model}`,
      }))
      .sort((a, b) => b.totalCostUsd - a.totalCostUsd);
  }
}
