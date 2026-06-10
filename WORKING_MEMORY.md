# Working Memory — Agentic FinOps Platform

## Conventions

- **Skills** — contextual expertise in `skills/<name>/SKILL.md` with YAML frontmatter
- **Knowledge** — retrieval-oriented facts in `docs/`
- **Tools** — MCP servers in `mcp/mcp-suite.json`; secrets via env, never committed
- **Specs** — feature specs in `docs/specs/`; tests before implementation
- **Python** — use Homebrew-installed `pyenv`, set the local project Python version, then create and activate a project-local `venv`

## MCP config shape

```json
{ "mcpServers": { "name": { "command": "...", "args": [], "disabled": false } } }
```

## Data paths (per client)

- CUR Parquet/JSON → S3 → ingestion → CurStore / DuckDB
- AI usage → Postgres / AiUsageStore
- Findings → Postgres / FindingsStore
- Reports → S3 / markdown output

## Agent IDs

- `cloud-cost-analyst`, `tokenomics-analyst`, `executive-narrative`, `anomaly-agent`, `assessment-agent`
