# Git Workflow

## Branching

- Trunk-based: short-lived feature branches from `main`
- Branch naming: `feat/SPEC-XXX-slug`, `fix/`, `docs/`, `infra/`

## Commits

Conventional commits:

- `feat:` new capability
- `fix:` bug fix
- `test:` tests only
- `docs:` documentation
- `infra:` CDK/IaC

## Pull requests

PR description must include:

1. Link to `docs/specs/SPEC-XXX.md`
2. AC checklist with checkboxes
3. Test command output summary (`bun test`)
4. For infra: `cdk diff` summary or N/A

## Review gates

- Spec exists before implementation PR (except hotfixes)
- All tests green
- Biome lint pass
- Human review for client-facing narrative changes
