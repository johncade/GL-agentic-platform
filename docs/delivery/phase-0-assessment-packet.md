# Phase 0 Assessment Packet

## Purpose

This packet turns the Phase 0 methodology into a consulting-ready asset for sales discovery, a first paid diagnostic, or the opening step of an ongoing FinOps engagement.

The assessment is intentionally advisory. It helps GriffinLabs identify the client's current maturity across Cloud FinOps and AI FinOps, prioritize the first 90 days, and create a shared evidence baseline before deeper billing ingestion begins.

## Included artifacts

| Artifact | Source | Use |
|----------|--------|-----|
| Assessment template | `src/assessment/template.ts` | Consultant-facing checklist with Cloud FinOps and AI FinOps sections. |
| Maturity rubric | `src/assessment/rubric.ts` | Deterministic 1-5 scoring across six domains. |
| Acceptance tests | `src/assessment/assessment.test.ts` | Verifies equal pillar coverage, deterministic scoring, and 90-day plan output. |
| Example completed assessment | This packet | Shows the expected client-ready shape. |

## Assessment template

```md
# FinOps Assessment - {clientId}

## Cloud FinOps
- [ ] Cloud Spend Visibility
- [ ] Allocation and Tagging
- [ ] Optimization Practices
- [ ] Commitment Management
- [ ] Anomaly Response

## AI FinOps
- [ ] AI Provider Spend Visibility
- [ ] Attribution and Chargeback
- [ ] Model Governance
- [ ] Tokenomics and Unit Economics
- [ ] AI Anomaly Response

## Maturity Summary
- Cloud overall: {score}/5
- AI FinOps overall: {score}/5
- Combined overall: {score}/5

### Top Priorities
1. {priority}
2. {priority}
3. {priority}

## 90-Day Plan
- Days 1-30: {priority}
- Days 31-60: {priority}
- Days 61-90: {priority}
```

## Example completed assessment

Example input profile:

| Domain | Evidence | Score driver |
|--------|----------|--------------|
| Cloud visibility | CUR is enabled; tags exist but are incomplete. | Partial visibility with inconsistent allocation. |
| Cloud optimization | Waste reviews are ad hoc. | No recurring backlog or savings cadence. |
| Cloud governance | Finance and engineering review spend monthly. | Some operating rhythm exists. |
| AI visibility | No central provider billing view. | Usage is fragmented across tools/providers. |
| AI governance | Approved models are discussed but not enforced. | Policy exists informally. |
| AI tokenomics | No team/model unit economics. | Token spend is not tied to product outcomes. |

Expected output:

```md
# FinOps Assessment - client-acme

## Maturity Summary
- Cloud overall: 2/5
- AI FinOps overall: 2/5
- Combined overall: 2/5

### Top Priorities
1. Measure AI unit economics and model mix efficiency
2. Attribute AI provider spend by team and product
3. Establish cloud optimization backlog and cadence

## 90-Day Plan
- Days 1-30: Measure AI unit economics and model mix efficiency
- Days 31-60: Attribute AI provider spend by team and product
- Days 61-90: Establish cloud optimization backlog and cadence
```

## Scoring explanation

The rubric scores each domain from 1 to 5 by averaging collected responses and rounding to the nearest whole number. Scores are clamped to the 1-5 range and require at least one response per domain.

| Score | Meaning |
|-------|---------|
| 1 | Ad hoc, fragmented, or unknown. |
| 2 | Partially visible but inconsistent or manual. |
| 3 | Repeatable baseline exists with clear owners. |
| 4 | Managed process with regular review and measurable outcomes. |
| 5 | Optimized, automated where appropriate, and continuously improved. |

The combined score weights Cloud FinOps and AI FinOps equally. This preserves the platform's dual-pillar strategy and prevents AI spend governance from becoming a secondary appendix.

## Sales discovery and paid diagnostic use

Use this packet in the first client conversation to:

- Establish whether the client has enough cloud and AI spend complexity for GriffinLabs to create value.
- Identify missing source data before Phase 1, especially CUR access, tagging taxonomy, AI provider exports, and ownership mapping.
- Create a credible first 90-day roadmap without requiring production access on day one.
- Convert discovery into a paid diagnostic by showing the delta between current maturity and a recurring FinOps operating model.

## Consultant review checklist

- [ ] Confirm all six domains have evidence notes or a documented reason evidence is missing.
- [ ] Confirm Cloud FinOps and AI FinOps are both discussed with the client.
- [ ] Validate that the top three priorities match client pain, not only lowest rubric scores.
- [ ] Identify source data required for Phase 1 before promising automated reporting.
- [ ] Record any client-specific terminology in project memory before the next engagement step.
