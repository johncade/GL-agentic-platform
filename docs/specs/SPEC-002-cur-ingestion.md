# SPEC-002: CUR 2.0 Ingestion

## Story reference

- [US-002](../requirements/stories/US-002-cur-ingestion.md)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-002.1 | Parse into normalized schema | `src/ingestion/cur/cur.test.ts` |
| AC-002.2 | Golden total match | `src/ingestion/cur/cur.test.ts` |
| AC-002.3 | CurIngestionError on bad input | `src/ingestion/cur/cur.test.ts` |

## Data contracts

- Input: JSON normalized CUR (Parquet via DuckDB in prod)
- Output: `CurStore` in memory
