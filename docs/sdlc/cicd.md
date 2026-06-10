# CI/CD Pipeline Design

## Pipeline stages (GitHub Actions)

```yaml
# .github/workflows/ci.yml
1. checkout
2. setup-bun
3. bun install --frozen-lockfile
4. bun run lint          # biome check
5. bun test              # unit + integration
6. bun run infra:synth   # CDK synth (no deploy)
7. spec-check (optional) # verify PR links spec for feat/* branches
```

## Gates

| Gate | Blocks merge if |
|------|-----------------|
| Lint | Biome errors |
| Test | Any failing test |
| Synth | CDK synthesis failure |
| Coverage | Critical path AC tests missing (manual review Phase 1) |

## Deploy (manual, per environment)

- `bun run infra:deploy` — requires AWS credentials + approved PR
- `cdk diff` reviewed before prod deploy
- Client data plane stacks deployed per onboarding

## Secrets in CI

- No client billing credentials in CI
- Tests use fixtures only
- Integration tests use in-memory DuckDB / sqlite
