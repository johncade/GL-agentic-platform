---
name: FinOps Agentic Platform
overview: GriffinLabs agentic FinOps platform delivered through a four-stage SDLC (requirements → design → planning → implementation) with designated agents authoring Cursor rules at each gate, spec-driven development with test-first acceptance criteria, and modular phased ROI.
todos:
  - id: stage-a-requirements
    content: "Stage A: Requirements gathering — PRD, user stories, acceptance criteria, domain glossary; Requirements Agent authors requirements.mdc"
    status: completed
  - id: stage-b-design
    content: "Stage B: Design & architecture — ADRs, system/context diagrams, data schemas; Architecture Agent authors stack.mdc + iac.mdc"
    status: completed
  - id: stage-c-sdlc
    content: "Stage C: Planning & SDLC — spec templates, test strategy, CI/CD, phase backlog; SDLC Agent authors sdlc.mdc + typescript-bun.mdc"
    status: completed
  - id: stage-d-impl-phase0
    content: "Stage D Phase 0: Assessment templates + maturity rubric (spec → tests → impl)"
    status: in_progress
  - id: stage-d-impl-phase1
    content: "Stage D Phase 1: CUR pipeline, Cloud Cost Analyst, narrative agent (spec → tests → impl)"
    status: pending
  - id: stage-d-impl-phase1b
    content: "Stage D Phase 1b: AI Usage schema, provider connectors, Tokenomics Analyst (spec → tests → impl)"
    status: pending
  - id: stage-d-impl-phase2
    content: "Stage D Phase 2: CloudWatch anomalies, alerts, GPU ESR, eval pipeline (spec → tests → impl)"
    status: pending
isProject: false
---

# GriffinLabs Agentic FinOps Platform

## Product intent (summary)

A **24/7 virtual FinOps team** bundled with GriffinLabs consulting. Two equal pillars:


| Pillar           | Scope                                                    | Example outputs                                                                    |
| ---------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| **Cloud FinOps** | AWS-first (Phase 1), later Azure/GCP                     | Maturity assessment, CUR reports, rightsizing, anomalies, optional IaC remediation |
| **AI FinOps**    | Anthropic, OpenAI, Bedrock, Cursor/Windsurf, LLM proxies | Attribution, tokenomics, model routing economics, GPU ESR, governance              |


**Deployment:** Hybrid — shared orchestration core + dedicated per-client data plane.
**Cloud scope:** AWS-first Phase 1.

---

## Delivery model: four SDLC stages

All platform work flows through four gated stages. Each stage has a **designated agent** whose primary deliverable includes **Cursor rules** (`.cursor/rules/*.mdc`) that persist constraints for all subsequent work.

```mermaid
flowchart LR
  A[Stage A Requirements] --> B[Stage B Design]
  B --> C[Stage C Planning and SDLC]
  C --> D[Stage D Implementation]
  A -->|requirements.mdc| Rules[.cursor/rules]
  B -->|stack.mdc iac.mdc| Rules
  C -->|sdlc.mdc typescript-bun.mdc| Rules
  D -->|agents.mdc mcp.mdc| Rules
  Rules --> D
```



**Gate criteria:** Each stage completes only when its artifacts are reviewed and its Cursor rules are committed. No implementation begins until Stage C rules exist.

---

## Stage A — Requirements gathering

### Designated agent: **Requirements Analyst Agent**

**Role:** Elicit, structure, and validate what the platform must do before any technical decisions. Acts as product owner proxy for GriffinLabs consulting + platform needs.

### Deliverables


| Artifact                            | Location                                        | Purpose                                            |
| ----------------------------------- | ----------------------------------------------- | -------------------------------------------------- |
| Product Requirements Document (PRD) | `docs/requirements/PRD.md`                      | Vision, ICP, pillars, non-goals                    |
| Capability matrix                   | `docs/requirements/capabilities.md`             | Cloud FinOps + AI FinOps features by phase         |
| User stories                        | `docs/requirements/stories/`                    | As-a / I-want / So-that per persona                |
| Acceptance criteria                 | Per-story `AC-*.md` or embedded Given/When/Then | Testable conditions for spec-driven dev            |
| Domain glossary                     | `docs/requirements/glossary.md`                 | FinOps, tokenomics, CUR, ESR, autonomy tiers       |
| Constraints register                | `docs/requirements/constraints.md`              | Compliance, data isolation, human-in-the-loop      |
| Stakeholder personas                | `docs/requirements/personas.md`                 | FinOps lead, CFO, engineer, GriffinLabs consultant |


### Personas to cover

- **GriffinLabs consultant** — runs assessments, reviews agent output, delivers to client
- **Client FinOps / finance lead** — wants narratives, chargeback, anomaly alerts
- **Client engineer** — wants actionable fixes, optional PR drafts
- **Platform operator (you)** — margin control, meta-FinOps on agent run costs

### Cursor rule authored: `requirements.mdc`

```
alwaysApply: true
```

**Rule content themes:**

- Every feature starts from a user story with explicit acceptance criteria
- Dual-pillar parity: AI FinOps requirements must not be deferred as "future nice-to-have"
- Autonomy tiers (Advisory / Prescriptive / Automated) must be tagged on every remediation story
- Numbers in agent output must trace to a data source (no invented dollar amounts)
- Mid-market ICP constraints: light procurement, founder-led review gates
- Reference glossary terms consistently in specs and code comments

### Stage A exit gate

- [ ] PRD approved
- [ ] Phase 1 stories have acceptance criteria
- [ ] `requirements.mdc` committed
- [ ] No open P0 requirement ambiguities

---

## Stage B — Design and architecture

### Designated agent: **Platform Architecture Agent**

**Role:** Translate requirements into system design, data models, integration boundaries, and infrastructure topology. Owns technical decisions recorded as ADRs.

### Deliverables


| Artifact               | Location                            | Purpose                                               |
| ---------------------- | ----------------------------------- | ----------------------------------------------------- |
| System context diagram | `docs/architecture/context.md`      | External systems, client boundaries                   |
| Container diagram      | `docs/architecture/containers.md`   | Orchestration core, data plane, MCP boundary          |
| ADRs                   | `docs/architecture/adr/`            | One decision per file (runtime, DB, auth, etc.)       |
| Data schemas           | `docs/architecture/schemas/`        | AI Usage Canonical Schema, Findings schema, CUR model |
| Agent catalog          | `docs/architecture/agents.md`       | Specialist agents, tools, memory scope                |
| Security model         | `docs/architecture/security.md`     | Per-client isolation, IAM tiers, secrets              |
| Integration map        | `docs/architecture/integrations.md` | CUR 2.0, CloudWatch, provider APIs                    |


### Key architecture (retained from prior plan)

```mermaid
flowchart TB
  subgraph clientInterface [Client Interface]
    Chat[Chat]
    Reports[Reports]
    Alerts[Alerts]
  end
  subgraph orchestration [Shared Orchestration Core]
    Router[Intent Router]
    Planner[Workflow Planner]
    Evaluator[Agent Evaluator]
    Memory[Shared Memory]
  end
  subgraph agents [Specialist Agents]
    AssessAgent[Assessment]
    CostAgent[Cloud Cost]
    AIAgent[AI Tokenomics]
    ReportAgent[Narrative]
  end
  subgraph dataPlane [Dedicated Client Data Plane]
    CUR[CUR 2.0]
    CW[CloudWatch]
    AIUsage[AI Usage Store]
    Findings[Findings DB]
  end
  subgraph tools [MCP Tools]
    BillingMCP[Billing]
    ProviderMCP[AI Providers]
    IaCMCP[IaC]
  end
  clientInterface --> Router --> Planner --> agents
  agents --> tools
  agents --> dataPlane
  agents --> Memory
```



**Runtime:** AWS Bedrock AgentCore + Strands Agents.
**Seed patterns:** `agent-zero` MCP suite and skills; LangGraph state patterns from `agentic-resume-screener`.

### Cursor rules authored

#### `stack.mdc` (always apply)

**Rule content themes:**

- **Language:** TypeScript as primary application language; Python only for Strands/AgentCore runtime glue where SDK requires it
- **Runtime / package manager:** Bun for TS execution, testing, bundling, and scripts (`bun test`, `bun run`, `bunx`)
- **Agent runtime:** AWS Bedrock AgentCore + Strands Agents on AWS
- **Data plane:** Postgres (findings, metadata), S3 (CUR parquet, reports), DuckDB or Athena for CUR analytics
- **Orchestration:** Strands multi-agent patterns; LangGraph only where deterministic pipelines needed
- **API style:** REST or tRPC for internal services; MCP for all external/tool boundaries
- **Observability:** OpenTelemetry for platform and `ai_usage` telemetry
- **Auth:** IAM roles per client data plane; no long-lived keys in repo

#### `iac.mdc` (globs: `infra/`**, `**/*.ts` in CDK dirs)

**Rule content themes:**

- **IaC tool:** AWS CDK (TypeScript) — consistent with Bun/TS stack
- **Construct organization:** `lib/shared-core/`, `lib/client-data-plane/`, `lib/mcp-host/`
- **State:** CDK bootstrap per environment; client data planes as separate stacks or nested stacks
- **Tagging:** Mandatory `ClientId`, `Environment`, `ManagedBy=GriffinLabs` on all resources
- **Security defaults:** Encryption at rest, least-privilege IAM, no public S3, VPC endpoints where cost-effective
- **No clickops:** All infra changes via CDK + reviewed PR
- **Preview:** `cdk diff` required before deploy; destructive changes need explicit approval note in PR
- **Reuse:** Reference existing CDK patterns from `bootstrap-cloud-box-cdk` where applicable

### Stage B exit gate

- [ ] ADRs for runtime, data store, and client isolation approved
- [ ] Schemas versioned in `docs/architecture/schemas/`
- [ ] `stack.mdc` and `iac.mdc` committed
- [ ] Architecture reviewed against requirements traceability matrix

---

## Stage C — Planning and SDLC

### Designated agent: **SDLC Planning Agent**

**Role:** Define how work is specified, tested, reviewed, and shipped. Establishes spec-driven development workflow and engineering standards. Produces phased backlog with dependencies.

### Spec-driven development workflow

Every feature follows **Specify → Test → Implement → Verify**:

```mermaid
flowchart TD
  Story[User Story + AC] --> Spec[Feature Spec]
  Spec --> Tests[Write failing tests]
  Tests --> Review1[Spec and test review]
  Review1 --> Impl[Implement to pass tests]
  Impl --> Review2[Code review]
  Review2 --> Verify[AC verification + eval]
  Verify --> Done[Merge]
```



**Non-negotiable:** Tests that encode acceptance criteria are written **before** feature implementation. No feature PR merges without:

1. A spec document linking to story + AC
2. Failing tests committed (or same PR with red-then-green history)
3. All tests green
4. AC checklist marked in PR description

### Deliverables


| Artifact                | Location                          | Purpose                                        |
| ----------------------- | --------------------------------- | ---------------------------------------------- |
| Spec template           | `docs/sdlc/spec-template.md`      | Standard feature spec format                   |
| Test strategy           | `docs/sdlc/test-strategy.md`      | Unit, integration, contract, agent eval layers |
| Phase backlog           | `docs/sdlc/backlog.md`            | Ordered epics with dependencies                |
| Branch / PR conventions | `docs/sdlc/git-workflow.md`       | Trunk-based, conventional commits              |
| CI/CD pipeline design   | `docs/sdlc/cicd.md`               | Gates: lint, test, cdk synth, spec check       |
| Definition of Done      | `docs/sdlc/definition-of-done.md` | Per feature and per phase                      |
| Risk register           | `docs/sdlc/risks.md`              | Carried from business case                     |


### Spec template structure

Each feature spec (`docs/specs/<feature-id>.md`) must include:

1. **Story reference** — link to user story
2. **Acceptance criteria** — verbatim from requirements, numbered
3. **Test plan** — which test files prove each AC
4. **Data contracts** — inputs/outputs, schema versions
5. **MCP tools required** — explicit tool list per agent feature
6. **Out of scope** — prevents scope creep
7. **Rollback / safety** — for any write or remediation capability

### Test layers


| Layer       | Tool                                      | Validates                                                          |
| ----------- | ----------------------------------------- | ------------------------------------------------------------------ |
| Unit        | `bun test`                                | Pure functions, parsers, schema validation, cost calculations      |
| Integration | `bun test` + testcontainers or LocalStack | CUR ingestion, DB writes, MCP tool wrappers                        |
| Contract    | JSON Schema / Zod snapshots               | API and MCP response shapes                                        |
| Agent eval  | Custom eval harness                       | Narrative accuracy, dollar figure provenance, actionability scores |
| IaC         | `cdk synth` + snapshot tests              | Stack resources, IAM policies                                      |


### Cursor rules authored

#### `sdlc.mdc` (always apply)

**Rule content themes:**

- Spec-driven development is mandatory: spec → failing tests → implementation
- Every PR references a feature spec in `docs/specs/`
- Acceptance criteria must map 1:1 to test cases (comment or table in spec)
- Conventional commits: `feat:`, `fix:`, `docs:`, `test:`, `infra:`
- PR description includes AC checklist with checkboxes
- No implementation without approved spec for features beyond hotfixes
- Agent features require eval test cases, not just unit tests
- Human-in-the-loop review required for client-facing narratives (Phase 1)

#### `typescript-bun.mdc` (globs: `**/*.ts`, `**/*.tsx`)

**Rule content themes:**

- **Runtime:** Bun (not Node/npm/pnpm for this project)
- **Package management:** `bun install`; lockfile `bun.lock`
- **Testing:** `bun test` native test runner; prefer built-in over Jest unless blocked
- **Linting:** Biome or ESLint + Prettier (decide in first ADR during Stage C; default **Biome** for Bun speed)
- **Types:** Strict TypeScript (`strict: true`); no `any` without ADR exception
- **Validation:** Zod at system boundaries (API, MCP, ingestion)
- **Imports:** Absolute imports via `tsconfig` paths; no circular deps
- **File layout:** `src/<domain>/` mirrors architecture containers
- **Scripts:** `package.json` scripts invoked via `bun run`
- **No silent failures:** FinOps calculations must throw typed errors, not return zero

### Phase backlog (ordered for Stage D)


| Epic                          | Depends on        | Stage D phase |
| ----------------------------- | ----------------- | ------------- |
| Repo scaffold + CI skeleton   | Stage C complete  | Pre-Phase 0   |
| Assessment templates + rubric | Scaffold          | Phase 0       |
| CUR 2.0 ingestion pipeline    | Scaffold, schemas | Phase 1       |
| Cloud Cost Analyst agent      | CUR pipeline      | Phase 1       |
| Executive Narrative agent     | Cost Analyst      | Phase 1       |
| AI Usage schema + CSV import  | Scaffold, schemas | Phase 1b      |
| Provider API connectors       | AI schema         | Phase 1b      |
| Tokenomics Analyst agent      | AI ingestion      | Phase 1b      |
| CloudWatch ingestion          | Phase 1           | Phase 2       |
| Anomaly + alert agents        | CloudWatch        | Phase 2       |
| Agent eval pipeline           | Phase 1 agents    | Phase 2       |


### Stage C exit gate

- [ ] Spec template and test strategy approved
- [ ] Phase 1 backlog specced at story + AC level
- [ ] `sdlc.mdc` and `typescript-bun.mdc` committed
- [ ] CI skeleton spec written (implementation is Stage D)

---

## Stage D — Implementation

### Designated agent: **Implementation Engineer Agent**

**Role:** Execute the backlog using all Cursor rules from Stages A–C. Writes additional rules for domain-specific implementation patterns as the codebase grows.

### Cursor rules authored (during implementation)


| Rule file           | Scope                                | When created                 |
| ------------------- | ------------------------------------ | ---------------------------- |
| `agents.mdc`        | `src/agents/`**, `skills/**`         | First agent feature          |
| `mcp.mdc`           | `src/mcp/**`, `mcp/*.json`           | First MCP integration        |
| `data-plane.mdc`    | `src/ingestion/**`, `src/schemas/**` | CUR pipeline start           |
| `finops-domain.mdc` | always apply                         | When FinOps calc code exists |


### Implementation loop (per feature)

1. **Pick story** from `docs/sdlc/backlog.md`
2. **Write spec** using `docs/sdlc/spec-template.md` → `docs/specs/<id>.md`
3. **Write failing tests** that map to each AC (commit or open draft PR)
4. **Implement** minimum code to pass tests
5. **Run** `bun test`, linter, `cdk synth` as applicable
6. **Agent eval** (if agent feature) — score against eval fixtures
7. **PR** with AC checklist + spec link
8. **Human review** (you) for client-facing outputs until eval confidence high

### Modular implementation phases (unchanged ROI logic)

#### Phase 0 — Methodology (Weeks 1–4)

- Assessment templates, GriffinLabs maturity rubric
- **Spec example:** `SPEC-001-assessment-template.md`
- **Tests:** Template renders required sections; rubric scores are deterministic

#### Phase 1 — Cloud FinOps core (Months 1–3)

- CUR 2.0 ingestion, Cloud Cost Analyst, Narrative agent, per-client data plane
- **Tests:** CUR parser fixtures; cost totals match golden files; narrative cites query IDs

#### Phase 1b — AI FinOps module (Months 2–4)

- AI Usage schema, OpenAI/Anthropic/Bedrock connectors, Tokenomics Analyst
- **Tests:** Schema validation; attribution reconciliation fixtures; unit cost math

#### Phase 2 — Continuous operations (Months 4–8)

- CloudWatch, anomalies, alerts, GPU ESR, eval pipeline v1
- **Tests:** Anomaly detection on synthetic spend series; alert routing

#### Phase 3 — Prescriptive automation (Months 8–12)

- IaC/GitHub integration, remediation tiers, multi-cloud FOCUS
- **Tests:** Dry-run remediation; IAM policy boundary tests

### Stage D exit gate (per phase)

- [ ] All phase stories have specs
- [ ] Test coverage meets `test-strategy.md` thresholds
- [ ] `agents.mdc` / `mcp.mdc` updated
- [ ] Phase demo against real or fixture client data
- [ ] ROI checkpoint documented

---

## Agent roster summary


| Stage                   | Agent                         | Primary outputs                   | Cursor rules                                                   |
| ----------------------- | ----------------------------- | --------------------------------- | -------------------------------------------------------------- |
| **A — Requirements**    | Requirements Analyst Agent    | PRD, stories, AC, glossary        | `requirements.mdc`                                             |
| **B — Design**          | Platform Architecture Agent   | ADRs, diagrams, schemas           | `stack.mdc`, `iac.mdc`                                         |
| **C — Planning & SDLC** | SDLC Planning Agent           | Spec template, backlog, CI design | `sdlc.mdc`, `typescript-bun.mdc`                               |
| **D — Implementation**  | Implementation Engineer Agent | Code, infra, tests, agents        | `agents.mdc`, `mcp.mdc`, `data-plane.mdc`, `finops-domain.mdc` |


These agents can be implemented as Cursor subagent types (`explore`, `generalPurpose`, `pr-reviewer`) or as dedicated skills in `.cursor/skills/` — that choice is a Stage C spec.

---

## Domain reference (retained)

### AI FinOps first-class capabilities

- AI Usage Canonical Schema; provider connectors; tokenomics (cost per outcome, model routing, GPU ESR, agent self-cost, chargeback)
- Agents: AI Attribution, Tokenomics Analyst, AI Governance, AI Anomaly

### Cloud FinOps capabilities

- FinOps Foundation maturity + GriffinLabs rubric; CUR-driven operations; CloudWatch-correlated anomalies; tiered remediation

### Cross-cutting

- Shared memory (client context, run artifacts, learning memory)
- Agent evaluation and feedback loop
- MCP tool catalog staged by phase
- Hybrid deployment: shared core + dedicated client data plane

### Business value (summary)

- Break-even: ~1 fractional client ($8–12K/mo) covers Phase 1–2 platform run costs
- Differentiation: practitioner + dual cloud/AI FinOps + agentic delivery
- ICP fit: mid-market, meaningful spend, light procurement

---

## Risks (summary)


| Risk                                         | Mitigation                                                    |
| -------------------------------------------- | ------------------------------------------------------------- |
| Skipping specs/tests under delivery pressure | Stage gates; `sdlc.mdc` always apply; PR template enforces AC |
| Stack sprawl                                 | `stack.mdc` locks Bun/TS/CDK; ADRs for exceptions             |
| Agent hallucination on costs                 | AC + eval tests require source query provenance               |
| Over-building                                | Phase backlog dependencies; ROI gate per phase                |


---

## Immediate next action (when executing)

**Start Stage A**, not Stage D. First concrete work:

1. Create `docs/requirements/` structure and PRD skeleton
2. Run Requirements Analyst Agent session to draft Phase 1 stories + AC
3. Commit `requirements.mdc`
4. Proceed to Stage B only after Stage A gate passes

