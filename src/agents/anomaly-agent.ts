import type { AnomalyResult } from "@/ingestion/cloudwatch/anomaly";
import type { MetricSeries } from "@/ingestion/cloudwatch/store";
import type { Finding } from "@/schemas/finding";

export interface AlertPayload {
  clientId: string;
  channel: "email" | "slack";
  summary: string;
  severity: string;
  provenanceIds: string[];
  recommendedSteps: string[];
  createdAt: string;
}

export function anomaliesToFindings(
  clientId: string,
  anomalies: AnomalyResult[],
  correlatedMetric?: string,
): Finding[] {
  const now = new Date().toISOString();
  return anomalies.map((a) => ({
    findingId: `finding-anomaly-${a.queryId}`,
    clientId,
    agentId: "anomaly-agent",
    type: "anomaly" as const,
    severity: a.severity === "critical" ? "critical" : a.severity,
    title: `Spend anomaly on ${a.date}`,
    description: `Daily spend $${a.value.toFixed(2)} exceeds baseline $${a.baseline.toFixed(2)}.${correlatedMetric ? ` Correlated metric: ${correlatedMetric}.` : ""}`,
    evidence: {
      queryId: a.queryId,
      source: "cloudwatch-store",
      rawValue: a.value,
    },
    autonomyTier: "advisory" as const,
    createdAt: now,
  }));
}

export function createAlertPayload(
  clientId: string,
  findings: Finding[],
  channel: "email" | "slack" = "email",
): AlertPayload {
  const top = findings[0];
  return {
    clientId,
    channel,
    summary: top ? `${top.title}: ${top.description}` : "No anomalies detected",
    severity: top?.severity ?? "info",
    provenanceIds: findings.map((f) => f.evidence?.queryId ?? "").filter(Boolean),
    recommendedSteps: [
      "Review CUR line items for the anomaly date",
      "Check CloudWatch metrics for correlated usage spikes",
      "Validate with service owners before taking action",
    ],
    createdAt: new Date().toISOString(),
  };
}

export function correlateWithMetrics(
  series: MetricSeries,
  anomalyDate: string,
): string | undefined {
  const point = series.points.find((p) => p.date === anomalyDate);
  if (!point) return undefined;
  return `${series.metric}=${point.value}`;
}
