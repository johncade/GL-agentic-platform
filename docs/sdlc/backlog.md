# Phase Backlog

## Pre-Phase 0

| Epic | Story | Depends on | Status |
|------|-------|------------|--------|
| Repo scaffold + CI | — | Stage C | Ready |
| MCP suite seed | — | Scaffold | Ready |

## Phase 0

| Epic | Story | Spec | Depends on | Status |
|------|-------|------|------------|--------|
| Assessment templates + rubric | US-001 | SPEC-001 | Scaffold | Complete |

## Phase 1

| Epic | Story | Spec | Depends on | Status |
|------|-------|------|------------|--------|
| CUR 2.0 ingestion | US-002 | SPEC-002 | Scaffold, schemas | Fixture/local complete; production wiring pending |
| Cloud Cost Analyst | US-003 | SPEC-003 | CUR pipeline | Fixture/local complete; production wiring pending |
| Executive Narrative | US-004 | SPEC-004 | Cost Analyst | Fixture/local complete; delivery packet pending |
| Orchestration core | — | SPEC-005 | Findings store | Fixture/local complete; runtime deployment pending |

## Phase 1b

| Epic | Story | Spec | Depends on | Status |
|------|-------|------|------------|--------|
| AI Usage schema + CSV | US-005 | SPEC-006 | Scaffold | Fixture/local complete; pilot data hardening pending |
| Provider connectors | US-005 | SPEC-007 | AI schema | Fixture/local complete; live API polling pending |
| Tokenomics Analyst | US-006 | SPEC-008 | AI ingestion | Fixture/local complete; unified delivery hardening pending |

## Phase 2

| Epic | Story | Spec | Depends on | Status |
|------|-------|------|------------|--------|
| CloudWatch ingestion | US-007 | SPEC-009 | Phase 1 | Fixture/local complete; live CloudWatch pending |
| Anomaly + alerts | US-007 | SPEC-010 | CloudWatch | Fixture/local complete; Slack/email dispatch pending |
| GPU ESR | — | SPEC-011 | CUR + CW | Fixture/local complete; production inputs pending |
| Agent eval pipeline | — | SPEC-012 | Phase 1 agents | Fixture/local complete; production telemetry pending |

## Phase 3 (future)

- IaC/GitHub remediation
- Multi-cloud FOCUS
- Automated tier 3 changes

## Milestone story point estimates

| Milestone | Estimate | Notes |
|-----------|----------|-------|
| Phase 0 — Methodology / Assessment | 3 | Closed as methodology and delivery packaging milestone. |
| Phase 1 — Cloud FinOps Core | 8 | Next delivery milestone; focus on paid-pilot operator workflow and evidence-backed monthly report. |
| Phase 1b — AI FinOps Module | 8 | Normalize real-world AI usage exports and merge AI findings into unified reporting. |
| Phase 2 — Continuous Operations | 13 | Live metrics, alerts, GPU ESR inputs, and eval hardening. |
| Pilot Readiness / Production Wiring | 13 | Durable stores, MCP enablement, secrets, evidence packs, and end-to-end pilot run. |
| Phase 3 — Prescriptive Automation | 21 | GitHub/IaC remediation, FOCUS/multi-cloud normalization, and scoped automation. |
