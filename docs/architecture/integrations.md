# Integration Map

## AWS CUR 2.0

- **Source:** S3 bucket (client or GriffinLabs cross-account)
- **Format:** Parquet (CUR 2.0)
- **Pipeline:** `src/ingestion/cur/` → DuckDB tables
- **Refresh:** Daily or on S3 event

## AWS Billing / Cost Explorer

- **Tool:** `aws_cost_optimization` MCP (awslabs billing-cost-management)
- **Use:** Live queries, commitment coverage, supplement to CUR

## CloudWatch

- **Phase:** 2
- **Metrics:** EC2, RDS, Lambda, custom billing metrics
- **Logs:** Correlation with cost spike windows
- **Module:** `src/ingestion/cloudwatch/`

## AI providers

| Provider | Method | Phase |
|----------|--------|-------|
| OpenAI | Usage API + invoice export | 1b |
| Anthropic | Usage API | 1b |
| AWS Bedrock | CUR line items + CloudWatch | 1 |
| CSV import | Canonical schema | 1b |
| Cursor/Windsurf | Export/manual | 2 |

## MCP suite

Seeded from agent-zero pattern. See `mcp/mcp-suite.json`.

Phase 1 enabled: filesystem, git, postgres, aws_cost_optimization  
Phase 1b: ai_provider_billing (custom)  
Phase 2: cloudwatch, github
