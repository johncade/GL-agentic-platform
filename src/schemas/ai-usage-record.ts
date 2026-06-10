import { z } from "zod";

export const AiProviderSchema = z.enum([
  "openai",
  "anthropic",
  "bedrock",
  "cursor",
  "windsurf",
  "other",
]);

export const AiUsageRecordSchema = z.object({
  recordId: z.string(),
  timestamp: z.string().datetime(),
  provider: AiProviderSchema,
  model: z.string(),
  workspaceOrTeam: z.string().optional(),
  productOrFeature: z.string().optional(),
  inputTokens: z.number().int().nonnegative().optional(),
  outputTokens: z.number().int().nonnegative().optional(),
  cachedTokens: z.number().int().nonnegative().optional(),
  costUsd: z.number().nonnegative(),
  latencyMs: z.number().int().nonnegative().optional(),
  requestId: z.string().optional(),
  attributionConfidence: z.number().min(0).max(1).optional(),
  clientId: z.string(),
});

export type AiUsageRecord = z.infer<typeof AiUsageRecordSchema>;
