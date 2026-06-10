# SPEC-009: CloudWatch Metrics Ingestion

## Story reference

- [US-007](../requirements/stories/US-007-anomaly-alerts.md) (ingestion prerequisite)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-009.1 | Daily spend series loaded from fixture into store | `src/ingestion/cloudwatch/cloudwatch.test.ts` |
| AC-009.2 | Anomaly detection identifies injected spike with severity | `src/ingestion/cloudwatch/cloudwatch.test.ts` |

## Data contracts

- **Input:** CloudWatch metric export JSON (`fixtures/cloudwatch/daily-spend.json`)
- **Output:** Time series in `CloudWatchStore`; `SpendAnomaly[]` from `detectSpendAnomalies`

## MCP tools required

- [ ] cloudwatch MCP (live — Phase 2 pilot)
- [x] Fixture JSON

## Out of scope

- Alert dispatch (see [SPEC-010](./SPEC-010-anomaly-alerts.md))
- Live SNS/Slack delivery

## Rollback / safety

- N/A — read-only ingestion and detection

## Implementation notes

- `src/ingestion/cloudwatch/store.ts`, `anomaly.ts`
