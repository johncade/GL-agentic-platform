# SPEC-011: GPU Effective Savings Rate (ESR)

## Story reference

- Phase 2 GPU economics (PRD AI FinOps pillar; no dedicated US)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-011.1 | ESR computed as `(onDemand - actual) / onDemand` with provenance | `src/ingestion/cloudwatch/cloudwatch.test.ts` |
| AC-011.2 | Invalid inputs throw `FinOpsCalculationError` (never zero on bad input) | `src/finops/gpu-esr.ts` (domain rule) |

## Data contracts

- **Input:** `GpuSavingsInput` — onDemandCostUsd, actualCostUsd, gpuHours, utilizationPercent
- **Output:** `GpuEsrResult` with `effectiveSavingsRate`, `effectiveSavingsUsd`, `costPerGpuHour`, `queryId`

## MCP tools required

- None (derived from CUR + CloudWatch GPU spend in production)

## Out of scope

- Automated RI/Savings Plan purchase recommendations
- Multi-cloud GPU pricing

## Rollback / safety

- N/A — advisory calculation only

## Implementation notes

- `src/finops/gpu-esr.ts` — `calculateGpuEsr`
- Every dollar figure includes `queryId: gpu-esr-{clientId}`
