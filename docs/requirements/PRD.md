# Product Requirements Document — GriffinLabs Agentic FinOps Platform

## Vision

Deliver a 24/7 virtual FinOps team that extends GriffinLabs consulting with an agentic platform clients cannot easily replicate. The platform governs **total technology spend** across cloud infrastructure and AI provider usage.

## ICP

- Mid-market / growth-stage organizations (~500–3,000 employees)
- Meaningful cloud spend without a dedicated FinOps team
- Light procurement; founder-led engagement preferred
- Emerging AI/API spend requiring attribution and governance

## Product pillars (equal priority)

### Cloud FinOps

AWS-first maturity assessment, CUR-driven reporting, optimization backlog, anomaly detection, and optional IaC remediation.

### AI FinOps

Provider spend attribution (Anthropic, OpenAI, Bedrock, dev tools), tokenomics, model routing economics, GPU ESR, and governance guardrails.

## Deployment model

**Hybrid:** Shared orchestration core + dedicated per-client data plane (billing, metrics, AI usage, findings).

## Personas

| Persona | Primary needs |
|---------|---------------|
| GriffinLabs consultant | Run assessments, review agent output, deliver client-ready artifacts |
| Client FinOps / finance lead | Spend narratives, chargeback, anomaly alerts |
| Client engineer | Actionable fixes, optional PR drafts |
| Platform operator | Margin control, meta-FinOps on agent run costs |

## Non-goals (Phase 1)

- Multi-cloud billing normalization (FOCUS) — Phase 3
- Fully autonomous remediation without human approval — Phase 3, tier 3 only
- Enterprise procurement / SSO integrations
- Client self-service SaaS signup

## Success metrics

- Phase 1: Monthly executive narrative generated from CUR with provenance within 30 min of data refresh
- Phase 1b: AI spend attributed to team/product with ≥80% confidence for connected providers
- Phase 2: Anomaly detected and alert dispatched within 4 hours of threshold breach
- Platform: Agent run cost tracked per client engagement (meta-FinOps)

## Constraints

See [constraints.md](./constraints.md).

## Traceability

Capabilities by phase: [capabilities.md](./capabilities.md)
User stories: [stories/](./stories/)
