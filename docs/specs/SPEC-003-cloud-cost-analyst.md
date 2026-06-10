# SPEC-003: Cloud Cost Analyst Agent

## Story reference

- [US-003](../requirements/stories/US-003-cloud-cost-analyst.md)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-003.1 | Top 10 drivers with queryIds | `src/agents/agents.test.ts` |
| AC-003.2 | Waste detection | `src/agents/agents.test.ts` |
| AC-003.3 | Provenance on dollar amounts | `src/agents/agents.test.ts` |

## MCP tools required

- [ ] aws_cost_optimization (live)
- [x] postgres / CurStore (fixture mode)
