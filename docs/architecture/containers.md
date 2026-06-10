# Container Diagram

## Containers

| Container | Responsibility | Technology |
|-----------|----------------|------------|
| Client Interface | Chat, reports, alerts | REST API + Markdown/JSON reports |
| Orchestration Core | Intent routing, workflow planning, eval | TypeScript services; Strands on AgentCore |
| Specialist Agents | Domain analysis tasks | Strands agents with bounded MCP tools |
| Findings Store | Structured agent outputs | Postgres |
| CUR Analytics | Billing aggregations | DuckDB (dev/small) / Athena (prod) |
| AI Usage Store | Normalized provider usage | Postgres |
| Object Store | CUR Parquet, report artifacts | S3 |
| MCP Host | Tool boundary | MCP servers (billing, git, providers) |

```mermaid
flowchart TB
  subgraph sharedCore [Shared Orchestration Core]
    API[API Gateway]
    Router[Intent Router]
    Planner[Workflow Planner]
    Evaluator[Evaluator]
    Memory[Memory Service]
  end

  subgraph agents [Specialist Agents]
    A1[Assessment]
    A2[Cloud Cost Analyst]
    A3[Tokenomics Analyst]
    A4[Narrative]
    A5[Anomaly]
  end

  subgraph clientPlane [Client Data Plane per ClientId]
    PG[(Postgres)]
    S3[(S3)]
    DDB[DuckDB CUR]
  end

  API --> Router --> Planner --> agents
  agents --> PG
  agents --> DDB
  agents --> S3
  Evaluator --> Memory
  agents --> MCP[MCP Tools]
```

## Data flow (monthly report)

1. CUR files land in client S3 → ingestion → DuckDB
2. Cloud Cost Analyst queries DuckDB → writes findings to Postgres
3. Narrative agent reads findings → generates Markdown report → S3
4. Consultant reviews → delivers to client
