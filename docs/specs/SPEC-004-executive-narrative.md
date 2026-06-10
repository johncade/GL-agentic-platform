# SPEC-004: Executive Narrative Agent

## Story reference

- [US-004](../requirements/stories/US-004-executive-narrative.md)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-004.1 | Executive summary, trend commentary, top opportunities | `src/agents/agents.test.ts` |
| AC-004.2 | Dollar figures map to finding `queryId` | `src/agents/agents.test.ts` |
| AC-004.3 | Markdown with timestamp and client id | `src/agents/agents.test.ts` |

## Data contracts

- **Input:** `Finding[]` from Cloud Cost Analyst (and optionally merged AI findings)
- **Output:** `NarrativeReport` with `markdown`, `provenanceIds`, `clientId`, `generatedAt`

## MCP tools required

- [ ] filesystem — write report artifacts to S3 (live deploy)
- [x] postgres / FindingsStore (fixture mode)

## Out of scope

- Automated client delivery without consultant review (Phase 1 HITL gate)
- AI FinOps narrative sections (Phase 1b unified report via pipeline merge)

## Rollback / safety

- N/A — read-only advisory output

## Implementation notes

- `src/agents/executive-narrative.ts` — `generateExecutiveNarrative`, `validateNarrativeProvenance`
- Integrated in `src/pipelines/monthly-report.ts` and eval harness
