import type { MetricSeries } from "./store";

export interface AnomalyResult {
  date: string;
  value: number;
  baseline: number;
  severity: "medium" | "high" | "critical";
  queryId: string;
}

export function detectSpendAnomalies(
  series: MetricSeries,
  thresholdMultiplier = 1.5,
): AnomalyResult[] {
  const points = series.points;
  if (points.length < 3) return [];

  const anomalies: AnomalyResult[] = [];

  for (let i = 2; i < points.length; i++) {
    const window = points.slice(Math.max(0, i - 3), i);
    const baseline = window.reduce((s, p) => s + p.value, 0) / window.length;
    const current = points[i];
    if (!current) continue;

    if (current.value > baseline * thresholdMultiplier) {
      const ratio = current.value / baseline;
      anomalies.push({
        date: current.date,
        value: current.value,
        baseline,
        severity: ratio > 2 ? "critical" : ratio > 1.75 ? "high" : "medium",
        queryId: `cw-anomaly-${series.clientId}-${current.date}`,
      });
    }
  }

  return anomalies;
}
