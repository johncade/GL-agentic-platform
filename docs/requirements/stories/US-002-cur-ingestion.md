# US-002: CUR 2.0 Ingestion

**As a** platform operator  
**I want** to ingest AWS CUR 2.0 Parquet files into the client data plane  
**So that** cost agents analyze authoritative billing data

## Acceptance criteria

### AC-002.1
**Given** a CUR 2.0 Parquet file in S3 or local fixture path  
**When** the ingestion pipeline runs  
**Then** line items are parsed into the normalized CUR schema

### AC-002.2
**Given** ingested CUR data  
**When** total cost is queried for a billing period  
**Then** the sum matches the golden fixture within $0.01 tolerance

### AC-002.3
**Given** invalid or corrupt Parquet input  
**When** ingestion runs  
**Then** a typed `CurIngestionError` is thrown with a descriptive message

**Autonomy tier:** N/A
