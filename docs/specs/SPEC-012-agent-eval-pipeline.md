# SPEC-012: Agent Eval Pipeline

## Story reference

- Phase 2 eval gate (supports all Phase 1+ agents)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-012.1 | Fixture run scores provenance on findings with financial amounts | `src/eval/eval.test.ts` |
| AC-012.2 | Fixture run scores actionability on finding descriptions | `src/eval/eval.test.ts` |
| AC-012.3 | Narrative provenance eval passes when figures trace to findings | `src/eval/eval.test.ts` |
| AC-012.4 | CLI runner exits 0 on passing fixture eval | `src/eval/run.ts` (via `bun run eval`) |

## Data contracts

- **Input:** `Finding[]`, optional `NarrativeReport`
- **Output:** `EvalResult` with dimension scores and `overallPassed`

## MCP tools required

- None

## Out of scope

- LLM-as-judge evaluators (future)
- Production telemetry scoring (Meta-FinOps Phase 2)

## Rollback / safety

- N/A — eval is read-only

## Implementation notes

- `src/orchestration/evaluator.ts` — scoring functions
- `src/eval/run.ts` — CI/local runner invoked by `bun run eval`
