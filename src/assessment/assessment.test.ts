import { describe, expect, test } from "bun:test";
import { applyMaturityRubric, getAssessmentSections } from "./rubric";
import { renderAssessmentTemplate } from "./template";
import type { AssessmentInput } from "./types";

const sampleInput: AssessmentInput = {
  clientId: "client-acme",
  domainResponses: {
    cloud_visibility: [2, 3],
    cloud_optimization: [2, 2],
    cloud_governance: [3, 3],
    ai_visibility: [1, 2],
    ai_governance: [2, 2],
    ai_tokenomics: [1, 1],
  },
  evidenceNotes: {
    cloud_visibility: "CUR enabled, tagging partial",
    ai_visibility: "No central AI billing view",
  },
};

describe("US-001 Assessment Template", () => {
  test("AC-001.1: template includes cloud and AI sections with equal prominence", () => {
    const sections = getAssessmentSections();
    expect(sections.cloud.length).toBeGreaterThan(0);
    expect(sections.ai.length).toBeGreaterThan(0);
    expect(sections.cloud.length).toBe(sections.ai.length);

    const rendered = renderAssessmentTemplate(sampleInput);
    expect(rendered).toContain("## Cloud FinOps");
    expect(rendered).toContain("## AI FinOps");
  });

  test("AC-001.2: rubric produces deterministic scores", () => {
    const r1 = applyMaturityRubric(sampleInput);
    const r2 = applyMaturityRubric(sampleInput);
    expect(r1).toEqual(r2);
    expect(r1.domainScores.ai_tokenomics).toBe(1);
    expect(r1.domainScores.cloud_governance).toBe(3);
  });

  test("AC-001.3: strategic summary includes top 3 priorities and 90-day plan", () => {
    const result = applyMaturityRubric(sampleInput);
    expect(result.priorities).toHaveLength(3);
    expect(result.planOutline).toHaveLength(3);

    const rendered = renderAssessmentTemplate(sampleInput);
    expect(rendered).toContain("## 90-Day Plan");
    expect(rendered).toContain("Top Priorities");
  });
});
