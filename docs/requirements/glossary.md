# Domain Glossary

| Term | Definition |
|------|------------|
| **CUR** | AWS Cost and Usage Report; authoritative billing line-item export (CUR 2.0 uses Parquet in S3). |
| **Tokenomics** | Economics of AI usage: cost per token, per outcome, model mix, prompt efficiency, routing tradeoffs. |
| **ESR (GPU Effective Savings Rate)** | Measure of realized savings on GPU workloads vs on-demand baseline. |
| **Autonomy tier — Advisory** | Agents recommend; humans execute. Read-only cloud/billing access. |
| **Autonomy tier — Prescriptive** | Agents provide step-by-step fixes and optional PR drafts. Read IaC repos. |
| **Autonomy tier — Automated** | Agents execute approved change classes with rollback. Scoped write IAM. |
| **Data plane** | Per-client isolated storage: CUR, CloudWatch, AI usage, findings. |
| **Orchestration core** | Shared GriffinLabs platform: routing, planning, evaluation, agent runtime. |
| **Finding** | Structured agent observation written to the findings store (type, severity, evidence, query_id). |
| **Provenance** | Traceability from a dollar figure or metric to a source query or API response. |
| **MCP** | Model Context Protocol; standard boundary for agent tools. |
| **AgentCore** | AWS Bedrock AgentCore managed agent runtime. |
| **Strands Agents** | AWS Strands multi-agent framework. |
| **FOCUS** | FinOps Open Cost and Usage Specification; multi-cloud billing normalization format. |
| **Meta-FinOps** | Tracking and optimizing the platform's own AI/agent run costs per client. |
| **Chargeback / showback** | Allocating cloud or AI costs to teams/products for accountability. |
| **Attribution confidence** | 0–1 score indicating how reliably spend maps to team/product/feature. |
