---
name: "autonomous-workflow-orchestrator"
description: "Plans and executes multi-step FinOps workflows with checkpoints and verification gates."
version: "1.0.0"
tags: ["orchestration", "finops", "workflow"]
triggers:
  - "orchestrate finops workflow"
  - "run monthly report"
allowed_tools:
  - filesystem
  - postgres
metadata:
  category: "operations"
  complexity: "advanced"
---

# Autonomous Workflow Orchestrator

## Instructions

1. Restate objective with measurable success criteria
2. Break work into phases with agentId, input, output, done condition
3. Run pre-flight checks (data plane access, client context)
4. Execute one phase at a time; verify artifacts
5. Persist queryIds and findings to memory
6. Publish run report: done, blocked, next action

## Quality Gates

- Every phase has a verification command (`bun test` or eval harness)
- Financial findings require provenance eval pass
- Client narratives require human review in Phase 1
