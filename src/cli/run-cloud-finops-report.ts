import { runCloudFinOpsPilotPacket } from "@/pipelines/cloud-finops-pilot";

interface CliOptions {
  clientId: string;
  curFixturePath?: string;
  outputDir?: string;
  runId?: string;
}

function parseArgs(argv: string[]): CliOptions {
  const options: Partial<CliOptions> = {};

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = argv[i + 1];

    if (arg === "--client" && next) {
      options.clientId = next;
      i += 1;
    } else if (arg === "--cur" && next) {
      options.curFixturePath = next;
      i += 1;
    } else if (arg === "--out" && next) {
      options.outputDir = next;
      i += 1;
    } else if (arg === "--run-id" && next) {
      options.runId = next;
      i += 1;
    }
  }

  if (!options.clientId) {
    throw new Error(
      "Missing required --client. Example: bun run report:cloud -- --client client-acme",
    );
  }

  return options as CliOptions;
}

async function main(): Promise<void> {
  const options = parseArgs(Bun.argv.slice(2));
  const result = await runCloudFinOpsPilotPacket(options.clientId, {
    curFixturePath: options.curFixturePath,
    outputDir: options.outputDir,
    runId: options.runId,
  });

  console.log("Cloud FinOps pilot packet generated");
  console.log(`clientId: ${result.clientId}`);
  console.log(`runId: ${result.runId}`);
  console.log(`findings: ${result.findingsCount}`);
  console.log(`evalPassed: ${result.evalPassed}`);
  console.log(`report: ${result.reportPath}`);
  console.log(`evidence: ${result.evidencePath}`);
  console.log(`findingsJson: ${result.findingsPath}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
