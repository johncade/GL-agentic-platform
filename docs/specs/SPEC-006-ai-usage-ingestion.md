# SPEC-006: AI Usage Schema and CSV Import

## Story reference

- [US-005](../requirements/stories/US-005-ai-usage-ingestion.md)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-005.1 | CSV Zod validation | `src/ingestion/ai-usage/ai-usage.test.ts` |
| AC-005.2 | Provider normalization | `src/ingestion/ai-usage/ai-usage.test.ts` |
| AC-005.3 | Attribution reconciliation | `src/ingestion/ai-usage/ai-usage.test.ts` |
