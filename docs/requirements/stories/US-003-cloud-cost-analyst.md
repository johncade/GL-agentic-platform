# US-003: Cloud Cost Analyst Agent

**As a** GriffinLabs consultant  
**I want** an agent that analyzes CUR data and produces optimization findings  
**So that** I can deliver actionable cloud cost insights without manual spreadsheet work

## Acceptance criteria

### AC-003.1
**Given** ingested CUR data for a billing period  
**When** the Cloud Cost Analyst runs  
**Then** findings include top 10 cost drivers by service with provenance query_ids

### AC-003.2
**Given** CUR data with idle or unattached resources patterns in fixtures  
**When** the analyst runs waste detection  
**Then** at least one waste-category finding is produced with estimated monthly savings

### AC-003.3
**Given** any finding with a dollar amount  
**When** the finding is stored  
**Then** `evidence.queryId` references a reproducible query against ingested data

**Autonomy tier:** Advisory
