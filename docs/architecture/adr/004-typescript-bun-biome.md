# ADR-004: TypeScript + Bun + Biome

## Status

Accepted

## Context

Need fast iteration, unified tooling, and strict typing for financial calculations.

## Decision

- **Runtime/package manager:** Bun
- **Language:** TypeScript strict mode
- **Linter/formatter:** Biome (single tool, Bun-friendly)
- **Validation:** Zod at boundaries

## Consequences

- No npm/pnpm for application code
- `bun test` for all TS tests
- Python isolated to `runtime/python/` if needed for Strands
