# Feature Spec Template

Copy to `docs/specs/SPEC-XXX-<slug>.md` for each feature.

---

# SPEC-XXX: [Feature Title]

## Story reference

- [US-XXX](../requirements/stories/US-XXX-*.md)

## Acceptance criteria

| ID | Criterion | Test file(s) |
|----|-----------|--------------|
| AC-XXX.1 | [verbatim from story] | `src/.../*.test.ts` |
| AC-XXX.2 | ... | ... |

## Data contracts

- **Input:** schema version, source
- **Output:** schema version, destination

## MCP tools required

- [ ] tool-name — purpose

## Out of scope

- ...

## Rollback / safety

- N/A for read-only features
- [For write/remediation: dry-run, approval gate, rollback steps]

## Implementation notes

- ...
