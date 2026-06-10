#!/usr/bin/env bun
import * as cdk from "aws-cdk-lib";
import { ClientDataPlaneStack } from "../lib/client-data-plane/stack";
import { SharedCoreStack } from "../lib/shared-core/stack";

const app = new cdk.App();

const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION ?? "us-east-1",
};

new SharedCoreStack(app, "GriffinLabsFinOpsSharedCore", {
  env,
  description: "Shared orchestration core for GriffinLabs Agentic FinOps Platform",
});

new ClientDataPlaneStack(app, "GriffinLabsFinOpsClientDataPlane", {
  env,
  clientId: app.node.tryGetContext("clientId") ?? "demo-client",
  description: "Dedicated client data plane (S3, IAM)",
});
