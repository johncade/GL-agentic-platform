import type { Finding } from "@/schemas/finding";

export interface NarrativeReport {
  clientId: string;
  generatedAt: string;
  markdown: string;
  provenanceIds: string[];
}

export function generateExecutiveNarrative(clientId: string, findings: Finding[]): NarrativeReport {
  const generatedAt = new Date().toISOString();
  const provenanceIds: string[] = [];

  const optimizations = findings.filter((f) => f.type === "optimization" || f.type === "waste");
  const totalSavings = optimizations.reduce(
    (sum, f) => sum + (f.estimatedMonthlySavingsUsd ?? 0),
    0,
  );

  for (const f of findings) {
    if (f.evidence?.queryId) {
      provenanceIds.push(f.evidence.queryId);
    }
  }

  const lines = [
    `# Executive Cost Summary — ${clientId}`,
    "",
    `*Generated: ${generatedAt}*`,
    "",
    "## Summary",
    `This period's analysis identified ${findings.length} findings across cloud spend.`,
    totalSavings > 0
      ? `Estimated monthly savings opportunity: **$${totalSavings.toFixed(2)}**.`
      : "Review top cost drivers below for optimization opportunities.",
    "",
    "## Top Opportunities",
    ...optimizations.slice(0, 5).map((f) => {
      const amount = f.evidence?.rawValue ?? f.estimatedMonthlySavingsUsd;
      const ref = f.evidence?.queryId ?? "N/A";
      return `- **${f.title}**: ${f.description}${amount != null ? ` ($${amount.toFixed(2)})` : ""} [${ref}]`;
    }),
    "",
    "## Provenance",
    ...provenanceIds.map((id) => `- ${id}`),
  ];

  return {
    clientId,
    generatedAt,
    markdown: lines.join("\n"),
    provenanceIds,
  };
}

export function validateNarrativeProvenance(report: NarrativeReport, findings: Finding[]): boolean {
  const figuresFromFindings = findings.filter((f) => f.evidence?.queryId);
  if (figuresFromFindings.length === 0) return true;
  return figuresFromFindings.every((f) => report.provenanceIds.includes(f.evidence?.queryId ?? ""));
}
