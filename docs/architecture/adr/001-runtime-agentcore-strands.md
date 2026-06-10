# ADR-001: Agent Runtime — AgentCore + Strands

## Status

Accepted

## Context

Platform requires multi-agent orchestration on AWS with MCP tool integration and managed scaling.

## Decision

Use **AWS Bedrock AgentCore** as managed runtime and **Strands Agents** for multi-agent patterns. TypeScript implements orchestration glue, data pipelines, and API layer; Python only where Strands SDK requires it.

## Consequences

- AWS-native deployment aligns with AWS-first ICP
- MCP tools remain the external action boundary
- Team must maintain Strands/AgentCore SDK compatibility
