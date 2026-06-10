export interface MetricPoint {
  date: string;
  value: number;
}

export interface MetricSeries {
  clientId: string;
  metric: string;
  points: MetricPoint[];
}

export class CloudWatchStore {
  private series: MetricSeries[] = [];

  load(s: MetricSeries): void {
    this.series.push(s);
  }

  getSeries(clientId: string, metric: string): MetricSeries | undefined {
    return this.series.find((s) => s.clientId === clientId && s.metric === metric);
  }
}
