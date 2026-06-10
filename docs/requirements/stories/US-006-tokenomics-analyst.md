# US-006: Tokenomics Analyst Agent

**As a** client FinOps lead  
**I want** unit economics for AI spend by team and model  
**So that** I can govern GenAI adoption and chargeback fairly

## Acceptance criteria

### AC-006.1
**Given** ingested AI usage records  
**When** tokenomics analysis runs  
**Then** cost per team, model, and total tokens are computed with provenance

### AC-006.2
**Given** usage with multiple models  
**When** model mix analysis runs  
**Then** recommendations identify higher-cost models with lower-utilization patterns

### AC-006.3
**Given** tokenomics findings  
**When** merged with cloud findings  
**Then** unified report section covers both pillars

**Autonomy tier:** Advisory
