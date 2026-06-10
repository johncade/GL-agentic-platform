# ADR-002: Data Stores — Postgres, DuckDB, S3

## Status

Accepted

## Context

Per-client data plane needs findings metadata, AI usage records, CUR analytics, and report artifacts.

## Decision

- **Postgres:** findings, AI usage, client metadata, eval scores
- **DuckDB:** CUR analytics for dev and small clients (Athena for large prod)
- **S3:** CUR Parquet source files, generated reports

## Consequences

- DuckDB enables fast local/fixture-based testing without AWS
- Migration path to Athena when CUR volume exceeds DuckDB comfort zone
