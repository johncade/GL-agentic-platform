import * as cdk from "aws-cdk-lib";
import type { Construct } from "constructs";

export class SharedCoreStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    cdk.Tags.of(this).add("ManagedBy", "GriffinLabs");
    cdk.Tags.of(this).add("Environment", "shared");
    cdk.Tags.of(this).add("Component", "orchestration-core");

    new cdk.CfnOutput(this, "StackPurpose", {
      value: "Shared orchestration core — extend with AgentCore runtime in Phase 2 deploy",
    });
  }
}
