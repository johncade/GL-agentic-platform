import type { AssessmentDomain, AssessmentInput, AssessmentResult } from "./types";

const DOMAINS: AssessmentDomain[] = [
  "cloud_visibility",
  "cloud_optimization",
  "cloud_governance",
  "ai_visibility",
  "ai_governance",
  "ai_tokenomics",
];

function scoreDomain(domain: AssessmentDomain, input: AssessmentInput): number {
  const responses = input.domainResponses[domain] ?? [];
  if (responses.length === 0) {
    throw new Error(`Missing responses for domain: ${domain}`);
  }
  const sum = responses.reduce((a, b) => a + b, 0);
  const avg = sum / responses.length;
  return Math.min(5, Math.max(1, Math.round(avg)));
}

export function applyMaturityRubric(input: AssessmentInput): AssessmentResult {
  const domainScores = Object.fromEntries(DOMAINS.map((d) => [d, scoreDomain(d, input)])) as Record<
    AssessmentDomain,
    number
  >;

  const cloudScores = [
    domainScores.cloud_visibility,
    domainScores.cloud_optimization,
    domainScores.cloud_governance,
  ];
  const aiScores = [
    domainScores.ai_visibility,
    domainScores.ai_governance,
    domainScores.ai_tokenomics,
  ];

  const cloudOverall = Math.round(cloudScores.reduce((a, b) => a + b, 0) / cloudScores.length);
  const aiOverall = Math.round(aiScores.reduce((a, b) => a + b, 0) / aiScores.length);
  const overall = Math.round((cloudOverall + aiOverall) / 2);

  const priorities = buildPriorities(domainScores);

  return {
    clientId: input.clientId,
    domainScores,
    cloudOverall,
    aiOverall,
    overall,
    priorities: priorities.slice(0, 3),
    planOutline: buildPlanOutline(priorities),
    evidence: input.evidenceNotes ?? {},
  };
}

function buildPriorities(scores: Record<AssessmentDomain, number>): string[] {
  const labels: Record<AssessmentDomain, string> = {
    cloud_visibility: "Improve cloud cost visibility and allocation",
    cloud_optimization: "Establish cloud optimization backlog and cadence",
    cloud_governance: "Strengthen cloud tagging and FinOps governance",
    ai_visibility: "Attribute AI provider spend by team and product",
    ai_governance: "Define AI usage policies and approved models",
    ai_tokenomics: "Measure AI unit economics and model mix efficiency",
  };

  return Object.entries(scores)
    .sort(([, a], [, b]) => a - b)
    .map(([domain]) => labels[domain as AssessmentDomain]);
}

function buildPlanOutline(priorities: string[]): string[] {
  return [
    `Days 1–30: ${priorities[0] ?? "Baseline spend visibility"}`,
    `Days 31–60: ${priorities[1] ?? "Optimization backlog execution"}`,
    `Days 61–90: ${priorities[2] ?? "Governance and chargeback readiness"}`,
  ];
}

export function getAssessmentSections(): { cloud: string[]; ai: string[] } {
  return {
    cloud: [
      "Cloud Spend Visibility",
      "Allocation and Tagging",
      "Optimization Practices",
      "Commitment Management",
      "Anomaly Response",
    ],
    ai: [
      "AI Provider Spend Visibility",
      "Attribution and Chargeback",
      "Model Governance",
      "Tokenomics and Unit Economics",
      "AI Anomaly Response",
    ],
  };
}
