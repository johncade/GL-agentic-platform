export type Intent =
  | "assessment"
  | "cloud_cost_analysis"
  | "ai_tokenomics"
  | "executive_report"
  | "anomaly_check"
  | "unknown";

const PATTERNS: Array<{ intent: Intent; keywords: string[] }> = [
  { intent: "assessment", keywords: ["assessment", "maturity", "evaluate"] },
  { intent: "cloud_cost_analysis", keywords: ["cur", "cloud cost", "aws spend", "optimization"] },
  {
    intent: "ai_tokenomics",
    keywords: ["tokenomics", "ai spend", "openai", "anthropic", "llm cost"],
  },
  { intent: "executive_report", keywords: ["narrative", "executive", "report", "summary"] },
  { intent: "anomaly_check", keywords: ["anomaly", "spike", "alert", "unusual"] },
];

export function routeIntent(message: string): Intent {
  const lower = message.toLowerCase();
  for (const { intent, keywords } of PATTERNS) {
    if (keywords.some((k) => lower.includes(k))) {
      return intent;
    }
  }
  return "unknown";
}
