# US-004: Executive Cost Narrative

**As a** client FinOps lead  
**I want** an easy-to-understand monthly spend summary  
**So that** I can brief finance and engineering leadership

## Acceptance criteria

### AC-004.1
**Given** Cloud Cost Analyst findings for a period  
**When** the narrative agent generates a report  
**Then** output includes executive summary, trend commentary, and top opportunities

### AC-004.2
**Given** any dollar figure in the narrative  
**When** the report is validated  
**Then** each figure maps to a finding `queryId` or CUR aggregation id

### AC-004.3
**Given** narrative output  
**When** formatted for delivery  
**Then** report is available as Markdown with a generation timestamp and client id

**Autonomy tier:** Advisory
