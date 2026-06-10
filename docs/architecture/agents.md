# Agent Catalog

## Orchestration

| Agent | Role | Tools | Memory |
|-------|------|-------|--------|
| Intent Router | Classify user/consultant requests | None | Session |
| Workflow Planner | Phase-based execution with checkpoints | call_subordinate pattern | Client context |
| Evaluator | Score runs on accuracy, provenance, actionability | Findings store read | Learning memory |

## Specialist agents

| Agent | Phase | MCP tools | Writes to |
|-------|-------|-----------|-----------|
| Assessment Agent | 0–1 | filesystem, fetch | Findings |
| Cloud Cost Analyst | 1 | postgres, aws_cost_optimization | Findings |
| Executive Narrative | 1 | filesystem, postgres | S3 reports |
| AI Attribution | 1b | postgres, ai_provider_billing | Findings |
| Tokenomics Analyst | 1b | postgres | Findings |
| Anomaly Agent | 2 | postgres, cloudwatch | Findings + Alerts |
| Remediation Agent | 3 | git, github, aws_iac | Findings + PRs |

## Memory scopes

1. **Client context** — tagging schema, approved models, SLOs, org structure
2. **Run artifacts** — queries executed, intermediate tables, draft findings
3. **Learning memory** — eval scores, human corrections, prompt/skill updates

## Guardrails (all agents)

- No dollar figures without `queryId` provenance
- Rollback notes required for production-impacting recommendations
- Autonomy tier enforced by IAM and tool allowlists
