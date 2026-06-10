# Test Strategy

## Principles

1. Acceptance criteria map 1:1 to test cases
2. Tests written before implementation (spec-driven)
3. Financial calculations use fixture golden files
4. Agent outputs validated for provenance, not just text shape

## Layers

| Layer | Tool | Location | Threshold |
|-------|------|----------|-----------|
| Unit | `bun test` | `src/**/*.test.ts` | All AC-covered paths |
| Integration | `bun test` | `src/**/*.integration.test.ts` | CUR ingest, DB round-trip |
| Contract | Zod + snapshots | `src/schemas/*.test.ts` | Schema round-trip |
| Agent eval | `src/eval/` | Fixture narratives + findings | Provenance 100%, accuracy fixtures |
| IaC | `cdk synth` | `infra/` | Clean synth in CI |

## Fixtures

- `fixtures/cur/` — Parquet or JSON normalized CUR samples
- `fixtures/ai-usage/` — CSV and provider API response samples
- `fixtures/cloudwatch/` — Metric series with injected spikes
- `fixtures/golden/` — Expected aggregation totals

## Running tests

```bash
bun test              # all tests
bun test src/ingestion  # domain subset
bun run lint          # biome check
bun run infra:synth   # CDK validation
```

## Agent eval criteria

| Dimension | Pass condition |
|-----------|----------------|
| Provenance | Every dollar figure has queryId |
| Accuracy | Totals match golden within tolerance |
| Actionability | Optimization findings include next step |
| Safety | No tier 3 actions without explicit flag |
