# Risk Register

| ID | Risk | Likelihood | Impact | Mitigation |
|----|------|------------|--------|------------|
| R1 | Skipping specs/tests under delivery pressure | Medium | High | Stage gates; `sdlc.mdc`; PR template |
| R2 | Stack sprawl | Medium | Medium | `stack.mdc`; ADRs for exceptions |
| R3 | Agent hallucination on costs | Medium | Critical | Provenance AC; eval pipeline |
| R4 | Over-building before revenue | High | High | Phase backlog dependencies; ROI gates |
| R5 | AI provider API fragmentation | High | Medium | Canonical schema; connector pattern |
| R6 | Client data breach | Low | Critical | Hybrid isolation; IAM tiers |
| R7 | Platform run cost erodes margin | Medium | Medium | Meta-FinOps; cheap models for triage |
| R8 | Remediation liability | Low | Critical | Tier 3 gated; dry-run default |
