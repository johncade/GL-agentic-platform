---
name: "finops-optimization-playbook"
description: "Performs FinOps investigation and optimization across cloud spend, commitments, and AI tokenomics with operational guardrails."
version: "1.0.0"
tags: ["finops", "aws", "cloud-cost", "ai-finops", "tokenomics", "optimization"]
triggers:
  - "analyze cloud cost"
  - "reduce AWS spend"
  - "ai spend governance"
  - "tokenomics"
allowed_tools:
  - aws_cost_optimization
  - postgres
  - filesystem
metadata:
  category: "finops"
  complexity: "advanced"
---

# FinOps Optimization Playbook

## Focus Areas

- Cloud spend visibility by account, service, workload, and owner
- AI provider spend attribution and tokenomics
- Commitment efficiency (Savings Plans, Reserved Instances)
- Waste reduction (idle resources, unattached storage)
- Unit economics (cost per service, request, team, model)

## Execution Steps

1. Build baseline: cloud CUR + AI usage trends and top drivers
2. Identify no-regret actions with low execution risk
3. Propose rightsizing and model routing with rollback notes
4. Prioritize by savings impact, confidence, and implementation risk
5. Track projected vs realized savings weekly

## Guardrails

- Never trade reliability SLOs for short-term savings
- Require rollback paths for production-impacting changes
- Dollar figures must include queryId provenance
- Dual-pillar parity: cloud and AI FinOps in every engagement
