export type AssessmentDomain =
  | "cloud_visibility"
  | "cloud_optimization"
  | "cloud_governance"
  | "ai_visibility"
  | "ai_governance"
  | "ai_tokenomics";

export interface AssessmentInput {
  clientId: string;
  domainResponses: Partial<Record<AssessmentDomain, number[]>>;
  evidenceNotes?: Partial<Record<AssessmentDomain, string>>;
}

export interface AssessmentResult {
  clientId: string;
  domainScores: Record<AssessmentDomain, number>;
  cloudOverall: number;
  aiOverall: number;
  overall: number;
  priorities: string[];
  planOutline: string[];
  evidence: Partial<Record<AssessmentDomain, string>>;
}
