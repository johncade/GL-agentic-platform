# US-005: AI Usage Ingestion

**As a** GriffinLabs consultant  
**I want** to ingest AI provider usage from CSV and API connectors  
**So that** AI FinOps analysis uses the same rigor as cloud billing

## Acceptance criteria

### AC-005.1
**Given** a CSV matching the AI Usage Canonical Schema  
**When** import runs  
**Then** all rows pass Zod validation and are stored

### AC-005.2
**Given** OpenAI and Anthropic usage fixtures  
**When** provider connectors normalize data  
**Then** output conforms to the canonical schema with provider and model fields

### AC-005.3
**Given** provider bill total and usage record totals  
**When** attribution reconciliation runs  
**Then** unattributed spend percentage is calculated and flagged if >20%

**Autonomy tier:** Advisory
