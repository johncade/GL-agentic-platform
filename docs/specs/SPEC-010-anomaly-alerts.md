# SPEC-010: Anomaly Detection and Alerts

## Story reference

- [US-007](../requirements/stories/US-007-anomaly-alerts.md)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-007.1 | Spike detection | `src/ingestion/cloudwatch/cloudwatch.test.ts` |
| AC-007.2 | Alert payload | `src/ingestion/cloudwatch/cloudwatch.test.ts` |
| AC-007.3 | Metric correlation | `src/ingestion/cloudwatch/cloudwatch.test.ts` |
