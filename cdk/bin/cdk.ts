#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { ProductApiStack111120251221 } from '../lib/cdk-stack';

const app = new cdk.App();
new ProductApiStack111120251221(app, 'ProductApiStack111120251221', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT, region: process.env.CDK_DEFAULT_REGION },
});
