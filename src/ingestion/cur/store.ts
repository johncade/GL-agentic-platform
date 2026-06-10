import { FinOpsCalculationError } from "@/lib/errors";
import type { CurLineItem } from "@/schemas/cur-line-item";

export interface ServiceCostSummary {
  service: string;
  totalCostUsd: number;
  queryId: string;
}

export class CurStore {
  private items: CurLineItem[] = [];

  load(items: CurLineItem[]): void {
    this.items = [...items];
  }

  get itemCount(): number {
    return this.items.length;
  }

  totalCostForPeriod(clientId: string): { total: number; queryId: string } {
    const filtered = this.items.filter((i) => i.clientId === clientId);
    if (filtered.length === 0) {
      throw new FinOpsCalculationError(`No CUR data for client: ${clientId}`);
    }
    const total = filtered.reduce((sum, i) => sum + i.costUsd, 0);
    return { total, queryId: `cur-total-${clientId}` };
  }

  topServicesByCost(clientId: string, limit = 10): ServiceCostSummary[] {
    const filtered = this.items.filter((i) => i.clientId === clientId);
    const byService = new Map<string, number>();

    for (const item of filtered) {
      byService.set(item.service, (byService.get(item.service) ?? 0) + item.costUsd);
    }

    return [...byService.entries()]
      .map(([service, totalCostUsd]) => ({
        service,
        totalCostUsd,
        queryId: `cur-top-service-${clientId}-${service.replace(/\s+/g, "-").toLowerCase()}`,
      }))
      .sort((a, b) => b.totalCostUsd - a.totalCostUsd)
      .slice(0, limit);
  }

  detectWaste(clientId: string): Array<{
    resourceId: string;
    reason: string;
    estimatedMonthlySavingsUsd: number;
    queryId: string;
  }> {
    const waste: Array<{
      resourceId: string;
      reason: string;
      estimatedMonthlySavingsUsd: number;
      queryId: string;
    }> = [];

    for (const item of this.items) {
      if (item.clientId !== clientId) continue;
      if (item.resourceId?.includes("unattached")) {
        waste.push({
          resourceId: item.resourceId,
          reason: "Unattached EBS volume incurring monthly storage charges",
          estimatedMonthlySavingsUsd: item.costUsd,
          queryId: `cur-waste-${item.lineItemId}`,
        });
      }
    }

    return waste;
  }
}
