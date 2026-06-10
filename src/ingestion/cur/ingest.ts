import { readFile } from "node:fs/promises";
import { CurIngestionError } from "@/lib/errors";
import { CurLineItemArraySchema } from "@/schemas/cur-line-item";
import type { CurStore } from "./store";

export async function ingestCurJsonFile(filePath: string, store: CurStore): Promise<number> {
  let raw: string;
  try {
    raw = await readFile(filePath, "utf-8");
  } catch (err) {
    throw new CurIngestionError(
      `Failed to read CUR file: ${filePath} — ${err instanceof Error ? err.message : String(err)}`,
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new CurIngestionError(`Invalid JSON in CUR file: ${filePath}`);
  }

  const result = CurLineItemArraySchema.safeParse(parsed);
  if (!result.success) {
    throw new CurIngestionError(
      `CUR schema validation failed: ${result.error.issues.map((i) => i.message).join("; ")}`,
    );
  }

  store.load(result.data);
  return result.data.length;
}
