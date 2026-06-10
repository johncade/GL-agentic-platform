import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { CurIngestionError } from "@/lib/errors";
import { ingestCurJsonFile } from "./ingest";
import { CurStore } from "./store";

const FIXTURE = join(import.meta.dir, "../../../fixtures/cur/sample-cur.json");
const GOLDEN_TOTAL = 216.5;

describe("US-002 CUR Ingestion", () => {
  test("AC-002.1: parses CUR JSON into normalized store", async () => {
    const store = new CurStore();
    const count = await ingestCurJsonFile(FIXTURE, store);
    expect(count).toBe(4);
    expect(store.itemCount).toBe(4);
  });

  test("AC-002.2: total cost matches golden fixture", async () => {
    const store = new CurStore();
    await ingestCurJsonFile(FIXTURE, store);
    const { total, queryId } = store.totalCostForPeriod("client-acme");
    expect(total).toBeCloseTo(GOLDEN_TOTAL, 2);
    expect(queryId).toBe("cur-total-client-acme");
  });

  test("AC-002.3: corrupt input throws CurIngestionError", async () => {
    const store = new CurStore();
    const badPath = join(import.meta.dir, "../../../fixtures/cur/nonexistent.json");
    expect(ingestCurJsonFile(badPath, store)).rejects.toThrow(CurIngestionError);
  });
});
