# Constraints Register

## Data isolation

- No cross-client billing, AI usage, or findings data in shared storage.
- Client data plane resources tagged with `ClientId`.
- Offboarding must support complete data export and deletion.

## Financial accuracy

- Dollar amounts in client-facing output must include provenance (query_id or source reference).
- Agents must not invent or estimate costs without labeling confidence and method.
- FinOps calculations must throw typed errors on invalid input; no silent zero returns.

## Human-in-the-loop

- Phase 1 client-facing narratives require consultant review before delivery.
- Automated remediation (tier 3) requires explicit SOW and client approval gates.
- Assessment scores must be explainable with evidence references.

## Security

- No long-lived cloud credentials in repository.
- Secrets via environment / AWS Secrets Manager per client data plane.
- Least-privilege IAM; read-only default for client integrations.

## ICP / GTM

- Light procurement: no enterprise SSO requirement in Phase 1–2.
- Founder-led review gates on platform outputs.
- Platform bundled with consulting; not standalone self-serve SaaS in Phase 1.

## Dual-pillar parity

- AI FinOps capabilities must not be deferred as optional add-ons in requirements or specs.
- Unified reporting must treat cloud and AI spend with equal rigor.
