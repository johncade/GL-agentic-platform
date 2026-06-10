import { readFile } from "node:fs/promises";
import { AiIngestionError } from "@/lib/errors";
import { AiUsageRecordSchema } from "@/schemas/ai-usage-record";
import type { AiUsageRecord } from "@/schemas/ai-usage-record";
import type { AiUsageStore } from "./store";

function parseCsvLine(line: string, headers: string[]): Record<string, string> {
  const values = line.split(",");
  const row: Record<string, string> = {};
  for (let i = 0; i < headers.length; i++) {
    row[headers[i] ?? ""] = values[i] ?? "";
  }
  return row;
}

function rowToRecord(row: Record<string, string>): AiUsageRecord {
  const record = {
    recordId: row.recordId,
    timestamp: row.timestamp,
    provider: row.provider,
    model: row.model,
    workspaceOrTeam: row.workspaceOrTeam || undefined,
    productOrFeature: row.productOrFeature || undefined,
    inputTokens: row.inputTokens ? Number(row.inputTokens) : undefined,
    outputTokens: row.outputTokens ? Number(row.outputTokens) : undefined,
    cachedTokens: row.cachedTokens ? Number(row.cachedTokens) : undefined,
    costUsd: Number(row.costUsd),
    latencyMs: row.latencyMs ? Number(row.latencyMs) : undefined,
    requestId: row.requestId || undefined,
    attributionConfidence: row.attributionConfidence
      ? Number(row.attributionConfidence)
      : undefined,
    clientId: row.clientId,
  };
  return AiUsageRecordSchema.parse(record);
}

export async function importAiUsageCsv(filePath: string, store: AiUsageStore): Promise<number> {
  let content: string;
  try {
    content = await readFile(filePath, "utf-8");
  } catch (err) {
    throw new AiIngestionError(
      `Failed to read AI usage CSV: ${filePath} — ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  const lines = content.trim().split("\n");
  if (lines.length < 2) {
    throw new AiIngestionError("CSV must have header and at least one data row");
  }

  const headers = lines[0]?.split(",") ?? [];
  const records: AiUsageRecord[] = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i]?.trim();
    if (!line) continue;
    try {
      records.push(rowToRecord(parseCsvLine(line, headers)));
    } catch (err) {
      throw new AiIngestionError(
        `Row ${i} validation failed: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  store.load(records);
  return records.length;
}
