import type { AiUsageRecord } from "@/schemas/ai-usage-record";

export interface OpenAiUsageRow {
  model: string;
  n_context_tokens_total: number;
  n_generated_tokens_total: number;
  cost_usd: number;
}

export interface AnthropicUsageRow {
  model: string;
  input_tokens: number;
  output_tokens: number;
  cache_read_input_tokens?: number;
  cost_usd: number;
}

export function normalizeOpenAiUsage(
  rows: OpenAiUsageRow[],
  clientId: string,
  team = "unattributed",
): AiUsageRecord[] {
  return rows.map((row, i) => ({
    recordId: `openai-${clientId}-${i}`,
    timestamp: new Date().toISOString(),
    provider: "openai" as const,
    model: row.model,
    workspaceOrTeam: team,
    inputTokens: row.n_context_tokens_total,
    outputTokens: row.n_generated_tokens_total,
    costUsd: row.cost_usd,
    attributionConfidence: 0.85,
    clientId,
  }));
}

export function normalizeAnthropicUsage(
  rows: AnthropicUsageRow[],
  clientId: string,
  team = "unattributed",
): AiUsageRecord[] {
  return rows.map((row, i) => ({
    recordId: `anthropic-${clientId}-${i}`,
    timestamp: new Date().toISOString(),
    provider: "anthropic" as const,
    model: row.model,
    workspaceOrTeam: team,
    inputTokens: row.input_tokens,
    outputTokens: row.output_tokens,
    cachedTokens: row.cache_read_input_tokens,
    costUsd: row.cost_usd,
    attributionConfidence: 0.85,
    clientId,
  }));
}

export function normalizeBedrockFromCur(
  lineItems: Array<{ model: string; costUsd: number; lineItemId: string }>,
  clientId: string,
): AiUsageRecord[] {
  return lineItems.map((item) => ({
    recordId: `bedrock-${item.lineItemId}`,
    timestamp: new Date().toISOString(),
    provider: "bedrock" as const,
    model: item.model,
    costUsd: item.costUsd,
    attributionConfidence: 0.9,
    clientId,
  }));
}

export function reconcileAttribution(
  providerBillTotal: number,
  usageRecordTotal: number,
): { unattributedPercent: number; flagged: boolean } {
  if (providerBillTotal <= 0) {
    return { unattributedPercent: 0, flagged: false };
  }
  const gap = Math.max(0, providerBillTotal - usageRecordTotal);
  const unattributedPercent = (gap / providerBillTotal) * 100;
  return { unattributedPercent, flagged: unattributedPercent > 20 };
}
