import * as cdk from "aws-cdk-lib";
import * as iam from "aws-cdk-lib/aws-iam";
import * as s3 from "aws-cdk-lib/aws-s3";
import type { Construct } from "constructs";

export interface ClientDataPlaneStackProps extends cdk.StackProps {
  clientId: string;
}

export class ClientDataPlaneStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: ClientDataPlaneStackProps) {
    super(scope, id, props);

    cdk.Tags.of(this).add("ManagedBy", "GriffinLabs");
    cdk.Tags.of(this).add("Environment", "prod");
    cdk.Tags.of(this).add("ClientId", props.clientId);

    const bucket = new s3.Bucket(this, "ClientDataBucket", {
      bucketName: undefined,
      encryption: s3.BucketEncryption.S3_MANAGED,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      enforceSSL: true,
      versioned: true,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
    });

    const readRole = new iam.Role(this, "ClientReadRole", {
      assumedBy: new iam.AccountPrincipal(cdk.Stack.of(this).account),
      description: `Read-only FinOps access for client ${props.clientId}`,
    });

    bucket.grantRead(readRole);

    new cdk.CfnOutput(this, "CurBucketName", { value: bucket.bucketName });
    new cdk.CfnOutput(this, "ClientId", { value: props.clientId });
  }
}
