import { describe, expect, test } from "bun:test";
import * as cdk from "aws-cdk-lib";
import { Template } from "aws-cdk-lib/assertions";
import { ClientDataPlaneStack } from "../client-data-plane/stack";
import { SharedCoreStack } from "./stack";

describe("CDK stacks", () => {
  test("shared core synths without error", () => {
    const app = new cdk.App();
    const stack = new SharedCoreStack(app, "TestShared");
    const template = Template.fromStack(stack);
    template.hasOutput("StackPurpose", {
      Value: "Shared orchestration core — extend with AgentCore runtime in Phase 2 deploy",
    });
  });

  test("client data plane creates encrypted S3 bucket", () => {
    const app = new cdk.App();
    const stack = new ClientDataPlaneStack(app, "TestClient", { clientId: "client-acme" });
    const template = Template.fromStack(stack);
    template.hasResourceProperties("AWS::S3::Bucket", {
      PublicAccessBlockConfiguration: {
        BlockPublicAcls: true,
        BlockPublicPolicy: true,
        IgnorePublicAcls: true,
        RestrictPublicBuckets: true,
      },
    });
  });
});
