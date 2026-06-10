import type { Finding } from "@/schemas/finding";
import { FindingSchema } from "@/schemas/finding";

export class FindingsStore {
  private findings: Finding[] = [];

  add(finding: Finding): void {
    FindingSchema.parse(finding);
    this.findings.push(finding);
  }

  addMany(findings: Finding[]): void {
    for (const f of findings) {
      this.add(f);
    }
  }

  list(clientId: string): Finding[] {
    return this.findings.filter((f) => f.clientId === clientId);
  }

  count(clientId?: string): number {
    if (clientId) return this.list(clientId).length;
    return this.findings.length;
  }
}
