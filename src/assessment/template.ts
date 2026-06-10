import { applyMaturityRubric, getAssessmentSections } from "./rubric";
import type { AssessmentInput, AssessmentResult } from "./types";

export function renderAssessmentTemplate(input: AssessmentInput): string {
  const sections = getAssessmentSections();
  const result = applyMaturityRubric(input);

  const lines: string[] = [
    `# FinOps Assessment — ${input.clientId}`,
    "",
    "## Cloud FinOps",
    ...sections.cloud.map((s) => `- [ ] ${s}`),
    "",
    "## AI FinOps",
    ...sections.ai.map((s) => `- [ ] ${s}`),
    "",
    "## Maturity Summary",
    renderSummary(result),
    "",
    "## 90-Day Plan",
    ...result.planOutline.map((p) => `- ${p}`),
  ];

  return lines.join("\n");
}

function renderSummary(result: AssessmentResult): string {
  return [
    `- Cloud overall: ${result.cloudOverall}/5`,
    `- AI FinOps overall: ${result.aiOverall}/5`,
    `- Combined overall: ${result.overall}/5`,
    "",
    "### Top Priorities",
    ...result.priorities.map((p, i) => `${i + 1}. ${p}`),
  ].join("\n");
}
