export class CurIngestionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CurIngestionError";
  }
}

export class FinOpsCalculationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "FinOpsCalculationError";
  }
}

export class AiIngestionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AiIngestionError";
  }
}
