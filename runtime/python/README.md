# AgentCore + Strands Runtime Glue

Python entry point for AWS Bedrock AgentCore deployment. TypeScript agents in `src/agents/` remain the source of truth for FinOps logic; this layer hosts Strands multi-agent orchestration when the SDK requires Python.

## Layout

```
runtime/python/
  README.md           # This file
  requirements.txt    # Strands/AgentCore SDK (pin on deploy)
  agent_runner.py     # Invokes monthly report pipeline via Bun subprocess
```

## Local smoke test

From repo root (after `bun install`):

```bash
python runtime/python/agent_runner.py --client-id client-acme --dry-run
```

## Deploy notes

- Wire to AgentCore runtime artifact per ADR-001
- IAM role scoped to client data plane (see `infra/lib/client-data-plane/`)
- MCP servers enabled per `mcp/mcp-suite.json` with client credentials
