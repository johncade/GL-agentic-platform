# System Context

## Overview

GriffinLabs Agentic FinOps Platform sits between GriffinLabs consultants, client stakeholders, and client cloud/AI systems.

```mermaid
flowchart TB
  Consultant[GriffinLabs Consultant]
  Finance[Client Finance Lead]
  Engineer[Client Engineer]
  Platform[Agentic FinOps Platform]
  AWS[AWS Account]
  AIProviders[AI Providers OpenAI Anthropic Bedrock]
  GitHub[GitHub IaC Repos]

  Consultant --> Platform
  Finance --> Platform
  Engineer --> Platform
  Platform --> AWS
  Platform --> AIProviders
  Platform -.-> GitHub
```

## External systems

| System | Integration | Phase |
|--------|-------------|-------|
| AWS CUR 2.0 (S3) | Parquet ingestion | 1 |
| AWS Cost Explorer / Billing MCP | Live queries | 1 |
| CloudWatch Logs/Metrics | Anomaly correlation | 2 |
| OpenAI Usage API | AI billing | 1b |
| Anthropic Usage API | AI billing | 1b |
| AWS Bedrock | CUR + CloudWatch | 1 |
| GitHub | IaC read / PR drafts | 3 |
| Slack / Email | Alert dispatch | 2 |

## Trust boundaries

- **Shared core:** GriffinLabs-operated orchestration, agent runtime, MCP hosts.
- **Client data plane:** Isolated per `ClientId` — S3, Postgres, DuckDB/Athena.
- **Client cloud:** Cross-account IAM roles; read-only default.
