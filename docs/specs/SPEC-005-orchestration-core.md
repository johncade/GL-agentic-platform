# SPEC-005: Orchestration Core

## Story reference

- Orchestration epic (no dedicated US; supports US-003–US-007 agent workflows)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-005.1 | Intent router classifies cloud, AI, narrative, and anomaly requests | `src/orchestration/orchestration.test.ts` |
| AC-005.2 | Workflow planner produces phased execution per intent | `src/orchestration/orchestration.test.ts` |
| AC-005.3 | Findings store validates and persists `Finding` objects | `src/orchestration/orchestration.test.ts` |
| AC-005.4 | Memory service tracks client context and eval feedback | `src/orchestration/orchestration.test.ts` |
| AC-005.5 | Evaluator scores finding provenance | `src/orchestration/orchestration.test.ts` |

## Data contracts

- **Input:** Natural-language intent strings; validated `Finding` writes
- **Output:** `WorkflowPlan`, persisted findings, `EvalResult`

## MCP tools required

- None at orchestration layer (agents invoke MCP at execution time)

## Out of scope

- AgentCore/Strands runtime deployment (see `runtime/python/` and ADR-001)
- Live API Gateway endpoints

## Rollback / safety

- N/A — orchestration is advisory; no infrastructure mutations

## Implementation notes

- `src/orchestration/intent-router.ts`, `workflow-planner.ts`, `findings-store.ts`, `memory.ts`, `evaluator.ts`
