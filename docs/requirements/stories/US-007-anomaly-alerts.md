# US-007: Cost Anomaly Detection and Alerts

**As a** client FinOps lead  
**I want** proactive alerts when cloud or AI spend anomalies occur  
**So that** I can investigate before month-end surprises

## Acceptance criteria

### AC-007.1
**Given** daily spend series with an injected spike in fixtures  
**When** anomaly detection runs  
**Then** the spike is flagged with severity and affected service/provider

### AC-007.2
**Given** a detected anomaly  
**When** alert dispatch runs  
**Then** an alert payload is created with summary, provenance, and recommended next steps

### AC-007.3
**Given** CloudWatch metric fixtures correlated with a cost spike  
**When** correlation runs  
**Then** findings include linked metric context

**Autonomy tier:** Advisory
