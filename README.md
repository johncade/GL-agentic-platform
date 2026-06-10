# GriffinLabs Agentic FinOps Platform

24/7 virtual FinOps team for GriffinLabs consulting clients. Dual pillars: **Cloud FinOps** (AWS-first) and **AI FinOps** (tokenomics, attribution).

## Stack

- TypeScript + Bun
- AWS CDK (infra)
- Bedrock AgentCore + Strands (runtime target)
- Postgres / DuckDB / S3 (per-client data plane)

## Development

```bash
bun install
bun test
bun run lint
bun run typecheck
bun run infra:synth
```

## Documentation

- Requirements: `docs/requirements/`
- Architecture: `docs/architecture/`
- SDLC: `docs/sdlc/`
- Feature specs: `docs/specs/`

## SDLC

Spec-driven: story → spec → failing tests → implementation. See `.cursor/rules/sdlc.mdc`.
