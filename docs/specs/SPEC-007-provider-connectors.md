# SPEC-007: AI Provider Connectors

## Story reference

- [US-005](../requirements/stories/US-005-ai-usage-ingestion.md) (AC-005.2)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-005.2 | OpenAI and Anthropic fixtures normalize to canonical schema | `src/ingestion/ai-usage/ai-usage.test.ts` |

## Data contracts

- **Input:** Provider-specific JSON (OpenAI usage export, Anthropic usage export)
- **Output:** `AiUsageRecord[]` per `docs/architecture/schemas/ai-usage-record.json`

## MCP tools required

- [ ] ai_provider_billing (live API polling — Phase 1b pilot)
- [x] Fixture JSON in `fixtures/ai-usage/`

## Out of scope

- Bedrock CUR line-item attribution (Phase 1 cloud pillar)
- Cursor/Windsurf exports (Phase 2)

## Rollback / safety

- N/A — read-only ingestion

## Implementation notes

- `src/ingestion/ai-usage/providers.ts` — `normalizeOpenAiUsage`, `normalizeAnthropicUsage`, `reconcileAttribution`
- CSV import covered by [SPEC-006](./SPEC-006-ai-usage-ingestion.md)
