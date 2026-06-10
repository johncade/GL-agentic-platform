import { z } from "zod";

export const CurLineItemSchema = z.object({
  lineItemId: z.string(),
  usageStartDate: z.string().datetime(),
  usageEndDate: z.string().datetime(),
  service: z.string(),
  productCode: z.string().optional(),
  usageType: z.string().optional(),
  operation: z.string().optional(),
  resourceId: z.string().optional(),
  costUsd: z.number(),
  usageAmount: z.number().optional(),
  usageUnit: z.string().optional(),
  accountId: z.string().optional(),
  region: z.string().optional(),
  tags: z.record(z.string()).optional(),
  clientId: z.string(),
});

export type CurLineItem = z.infer<typeof CurLineItemSchema>;

export const CurLineItemArraySchema = z.array(CurLineItemSchema);
