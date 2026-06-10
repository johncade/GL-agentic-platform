import { FinOpsCalculationError } from "@/lib/errors";

export interface GpuSavingsInput {
  onDemandCostUsd: number;
  actualCostUsd: number;
  gpuHours: number;
  utilizationPercent: number;
}

export interface GpuEsrResult {
  effectiveSavingsRate: number;
  effectiveSavingsUsd: number;
  costPerGpuHour: number;
  queryId: string;
}

export function calculateGpuEsr(clientId: string, input: GpuSavingsInput): GpuEsrResult {
  if (input.onDemandCostUsd <= 0) {
    throw new FinOpsCalculationError("onDemandCostUsd must be positive");
  }
  if (input.gpuHours <= 0) {
    throw new FinOpsCalculationError("gpuHours must be positive");
  }

  const effectiveSavingsUsd = Math.max(0, input.onDemandCostUsd - input.actualCostUsd);
  const effectiveSavingsRate = effectiveSavingsUsd / input.onDemandCostUsd;
  const costPerGpuHour = input.actualCostUsd / input.gpuHours;

  return {
    effectiveSavingsRate,
    effectiveSavingsUsd,
    costPerGpuHour,
    queryId: `gpu-esr-${clientId}`,
  };
}
