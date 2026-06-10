export interface ClientContext {
  clientId: string;
  taggingSchema?: Record<string, string>;
  approvedModels?: string[];
  sloConstraints?: string[];
  orgNotes?: string;
}

export interface RunArtifact {
  runId: string;
  clientId: string;
  queryIds: string[];
  startedAt: string;
  completedAt?: string;
}

export interface LearningFeedback {
  runId: string;
  score: number;
  dimension: "accuracy" | "provenance" | "actionability";
  notes?: string;
  createdAt: string;
}

export class MemoryService {
  private clientContexts = new Map<string, ClientContext>();
  private runArtifacts: RunArtifact[] = [];
  private learningFeedbacks: LearningFeedback[] = [];

  setClientContext(ctx: ClientContext): void {
    this.clientContexts.set(ctx.clientId, ctx);
  }

  getClientContext(clientId: string): ClientContext | undefined {
    return this.clientContexts.get(clientId);
  }

  recordRun(artifact: RunArtifact): void {
    this.runArtifacts.push(artifact);
  }

  getRuns(clientId: string): RunArtifact[] {
    return this.runArtifacts.filter((r) => r.clientId === clientId);
  }

  recordFeedback(feedback: LearningFeedback): void {
    this.learningFeedbacks.push(feedback);
  }

  averageScore(dimension: LearningFeedback["dimension"]): number {
    const relevant = this.learningFeedbacks.filter((f) => f.dimension === dimension);
    if (relevant.length === 0) return 0;
    return relevant.reduce((s, f) => s + f.score, 0) / relevant.length;
  }
}
