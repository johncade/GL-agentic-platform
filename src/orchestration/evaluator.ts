import type { NarrativeReport } from "@/agents/executive-narrative";
import type { Finding } from "@/schemas/finding";

export interface EvalScore {
  dimension: "accuracy" | "provenance" | "actionability";
  score: number;
  passed: boolean;
  details: string;
}

export interface EvalResult {
  runId: string;
  scores: EvalScore[];
  overallPassed: boolean;
}

export function evaluateFindingsProvenance(findings: Finding[]): EvalScore {
  const withAmounts = findings.filter(
    (f) => f.evidence?.rawValue != null || f.estimatedMonthlySavingsUsd != null,
  );
  if (withAmounts.length === 0) {
    return {
      dimension: "provenance",
      score: 1,
      passed: true,
      details: "No financial amounts to verify",
    };
  }
  const withProvenance = withAmounts.filter((f) => f.evidence?.queryId);
  const ratio = withProvenance.length / withAmounts.length;
  return {
    dimension: "provenance",
    score: ratio,
    passed: ratio === 1,
    details: `${withProvenance.length}/${withAmounts.length} findings have queryId`,
  };
}

export function evaluateNarrativeProvenance(
  report: NarrativeReport,
  findings: Finding[],
): EvalScore {
  const findingsWithEvidence = findings.filter((f) => f.evidence?.queryId);
  if (findingsWithEvidence.length === 0) {
    return {
      dimension: "provenance",
      score: 1,
      passed: true,
      details: "No findings with evidence",
    };
  }
  const allPresent = findingsWithEvidence.every((f) =>
    report.provenanceIds.includes(f.evidence?.queryId ?? ""),
  );
  return {
    dimension: "provenance",
    score: allPresent ? 1 : 0,
    passed: allPresent,
    details: allPresent ? "All finding queryIds in report" : "Missing provenance in narrative",
  };
}

export function evaluateActionability(findings: Finding[]): EvalScore {
  const actionable = findings.filter(
    (f) => f.type === "optimization" || f.type === "waste" || f.type === "tokenomics",
  );
  if (actionable.length === 0) {
    return {
      dimension: "actionability",
      score: 0,
      passed: false,
      details: "No actionable findings",
    };
  }
  const withDescription = actionable.filter((f) => f.description.length > 20);
  const ratio = withDescription.length / actionable.length;
  return {
    dimension: "actionability",
    score: ratio,
    passed: ratio >= 0.8,
    details: `${withDescription.length}/${actionable.length} have substantive descriptions`,
  };
}

export function runEvaluation(runId: string, findings: Finding[]): EvalResult {
  const scores = [evaluateFindingsProvenance(findings), evaluateActionability(findings)];
  return {
    runId,
    scores,
    overallPassed: scores.every((s) => s.passed),
  };
}
