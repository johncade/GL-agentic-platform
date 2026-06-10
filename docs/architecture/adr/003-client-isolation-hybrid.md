# ADR-003: Hybrid Deployment — Shared Core + Dedicated Data Plane

## Status

Accepted

## Context

FinOps clients require strong data isolation; full per-client stacks are costly to operate.

## Decision

Shared orchestration core (routing, agents, MCP hosts) with **dedicated data plane per ClientId** (S3, Postgres schema, IAM role).

## Consequences

- CDK nested stacks per client
- Clear offboarding via stack teardown
- No cross-tenant billing queries
