# Phase Backlog

## Pre-Phase 0

| Epic | Story | Depends on | Status |
|------|-------|------------|--------|
| Repo scaffold + CI | — | Stage C | Ready |
| MCP suite seed | — | Scaffold | Ready |

## Phase 0

| Epic | Story | Spec | Depends on |
|------|-------|------|------------|
| Assessment templates + rubric | US-001 | SPEC-001 | Scaffold |

## Phase 1

| Epic | Story | Spec | Depends on |
|------|-------|------|------------|
| CUR 2.0 ingestion | US-002 | SPEC-002 | Scaffold, schemas |
| Cloud Cost Analyst | US-003 | SPEC-003 | CUR pipeline |
| Executive Narrative | US-004 | SPEC-004 | Cost Analyst |
| Orchestration core | — | SPEC-005 | Findings store |

## Phase 1b

| Epic | Story | Spec | Depends on |
|------|-------|------|------------|
| AI Usage schema + CSV | US-005 | SPEC-006 | Scaffold |
| Provider connectors | US-005 | SPEC-007 | AI schema |
| Tokenomics Analyst | US-006 | SPEC-008 | AI ingestion |

## Phase 2

| Epic | Story | Spec | Depends on |
|------|-------|------|------------|
| CloudWatch ingestion | US-007 | SPEC-009 | Phase 1 |
| Anomaly + alerts | US-007 | SPEC-010 | CloudWatch |
| GPU ESR | — | SPEC-011 | CUR + CW |
| Agent eval pipeline | — | SPEC-012 | Phase 1 agents |

## Phase 3 (future)

- IaC/GitHub remediation
- Multi-cloud FOCUS
- Automated tier 3 changes
