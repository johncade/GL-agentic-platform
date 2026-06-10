# Product Brief — GriffinLabs Agentic FinOps Platform

## Project overview

A **24/7 virtual FinOps team** bundled with GriffinLabs consulting. The platform governs total technology spend across **Cloud FinOps** (AWS-first) and **AI FinOps** (provider attribution, tokenomics) with equal priority. Delivery is hybrid: shared orchestration core plus a dedicated per-client data plane.

## Target audience

| Audience | Need |
|----------|------|
| **GriffinLabs consultant** | Run assessments, review agent output, deliver client-ready artifacts |
| **Client FinOps / finance lead** | Spend narratives, chargeback, anomaly alerts |
| **Client engineer** | Actionable optimization findings; optional prescriptive IaC later |
| **Platform operator** | Margin control and meta-FinOps on agent run costs |

**ICP:** Mid-market / growth-stage (~500–3,000 employees), meaningful cloud and emerging AI spend, light procurement.

## Primary benefits / features

- **Dual-pillar parity:** Cloud and AI FinOps assessed, ingested, and reported together—not as an afterthought.
- **Maturity assessment:** FinOps Foundation + GriffinLabs rubric with deterministic scoring (Phase 0).
- **CUR-driven cloud analysis:** Ingestion, cost drivers, waste detection, executive narrative with dollar provenance (Phase 1).
- **AI tokenomics:** Canonical usage schema, CSV/API connectors, attribution reconciliation, model-mix recommendations (Phase 1b).
- **Continuous operations:** CloudWatch anomalies, alerts, GPU ESR, agent eval pipeline (Phase 2).
- **Tiered autonomy:** Advisory (default) → Prescriptive (IaC read) → Automated (scoped write) for remediation (Phase 3).

## High-level tech / architecture

| Layer | Choice |
|-------|--------|
| Language / runtime | TypeScript (strict), **Bun** for install, test, scripts |
| Agent runtime (target) | AWS Bedrock AgentCore + Strands Agents |
| Orchestration | Strands multi-agent; LangGraph for deterministic pipelines in `src/pipelines/` |
| Data plane | Postgres (findings, AI usage), S3 (CUR, reports), DuckDB/Athena for CUR analytics |
| External boundaries | MCP servers (`mcp/mcp-suite.json`) |
| Infrastructure | AWS CDK (TypeScript) — `infra/lib/shared-core/`, `infra/lib/client-data-plane/` |
| Quality | Spec-driven SDLC: story → spec → failing tests → implementation; Biome lint; GitHub Actions CI |

See `docs/architecture/` for ADRs, container diagram, and JSON schemas.
