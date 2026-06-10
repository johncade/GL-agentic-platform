import { z } from "zod";

export const FindingTypeSchema = z.enum([
  "optimization",
  "anomaly",
  "assessment",
  "governance",
  "waste",
  "commitment",
  "tokenomics",
]);

export const SeveritySchema = z.enum(["info", "low", "medium", "high", "critical"]);

export const AutonomyTierSchema = z.enum(["advisory", "prescriptive", "automated"]);

export const FindingSchema = z.object({
  findingId: z.string(),
  clientId: z.string(),
  agentId: z.string(),
  type: FindingTypeSchema,
  severity: SeveritySchema,
  title: z.string(),
  description: z.string(),
  estimatedMonthlySavingsUsd: z.number().optional(),
  evidence: z
    .object({
      queryId: z.string(),
      source: z.string(),
      rawValue: z.number().optional(),
    })
    .optional(),
  autonomyTier: AutonomyTierSchema.default("advisory"),
  createdAt: z.string().datetime(),
});

export type Finding = z.infer<typeof FindingSchema>;
