# Security Model

## Client isolation

- Separate CDK nested stack or stack instance per `ClientId`
- Dedicated S3 bucket prefix, Postgres database/schema, IAM roles
- No shared tables containing client billing or AI usage across tenants

## IAM tiers (maps to autonomy)

| Tier | AWS permissions | GitHub |
|------|-----------------|--------|
| Advisory | `ce:Get*`, `cur` S3 read, `cloudwatch:Get*` | None |
| Prescriptive | Above + `s3:GetObject` on IaC artifacts | Read repos |
| Automated | Scoped write per change class whitelist | PR create (approval required) |

## Secrets

- Stored in AWS Secrets Manager per client data plane
- Referenced by MCP server env at runtime; never committed
- `mcp/mcp-suite.json` uses `${VAR}` placeholders

## Encryption

- S3: SSE-S3 or SSE-KMS
- Postgres: encryption at rest (RDS default)
- TLS in transit for all API and MCP HTTP endpoints

## Agent safety

- Evaluator blocks client delivery if provenance missing on financial findings
- Human-in-the-loop gate on narratives in Phase 1
- Dry-run default for any remediation action in Phase 3
