# Cloud FinOps Pilot Workflow

## Purpose

This is the first Milestone 1 operator workflow. It turns a CUR fixture or client export into a consultant-reviewable Cloud FinOps packet:

- executive Markdown report;
- findings JSON;
- evidence pack with source path, query IDs, and eval results.

The workflow is advisory and designed for paid-pilot delivery before live Postgres/S3/MCP wiring.

## Command

```bash
bun run report:cloud -- --client client-acme
```

Optional arguments:

```bash
bun run report:cloud -- \
  --client client-acme \
  --cur fixtures/cur/sample-cur.json \
  --run-id phase1-client-acme-2026-06 \
  --out dist/reports/client-acme/phase1-client-acme-2026-06
```

## Outputs

| File | Purpose |
|------|---------|
| `executive-cloud-cost-report.md` | Client-facing draft for consultant review. |
| `evidence-pack.json` | Source data, query IDs, findings, eval scores, and Phase 1 gate criteria. |
| `findings.json` | Structured Cloud Cost Analyst findings. |

## Review gate

Before client delivery, the consultant should:

- confirm top cost drivers match the client's account and tagging context;
- validate savings estimates and likely owners;
- inspect `evidence-pack.json` for query IDs and eval results;
- decide whether the packet is ready for client delivery or needs manual narrative edits.

## Current limits

- Input is JSON-normalized CUR fixture/export data, not live S3 Parquet ingestion.
- Output is local filesystem, not S3 report artifact storage.
- Findings are cloud-only for this workflow; AI FinOps remains in the unified monthly pipeline and Phase 1b module.
- Package scripts require `bun` on `PATH`. On the current workstation, use `/Users/johncade/.bun/bin` if needed.
