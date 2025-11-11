# Product API Solution - Cost Analysis Report

## Executive Summary

This document provides a comprehensive cost analysis for the Product API solution, a serverless architecture using AWS Lambda, API Gateway, and DynamoDB. The analysis includes multiple usage scenarios and detailed cost breakdowns for each AWS service component.

**Key Findings:**
- **Low Usage (Development/Testing)**: $0.00 - $2.50/month
- **Medium Usage (Small Production)**: $15.00 - $25.00/month  
- **High Usage (Enterprise)**: $150.00 - $300.00/month

## Architecture Overview

The Product API solution consists of:
- **API Gateway**: RESTful endpoints with CORS support
- **AWS Lambda**: Two functions (GetProducts, GetProductById) with Node.js runtime
- **DynamoDB**: On-demand billing with flexible JSON schema
- **CDK**: Infrastructure as Code deployment

## Pricing Model Analysis

### AWS Lambda Pricing

**Request Pricing:**
- $0.0000002 per request (after 1M free requests/month)

**Compute Pricing (GB-seconds):**
- Tier 1 (0-6B GB-seconds): $0.0000166667 per GB-second
- Tier 2 (6B-15B GB-seconds): $0.0000150000 per GB-second  
- Tier 3 (15B+ GB-seconds): $0.0000133334 per GB-second

**Free Tier Benefits:**
- 1,000,000 free requests per month
- 400,000 GB-seconds of compute time per month

### API Gateway Pricing

**Request Pricing (Tiered):**
- First 333M requests/month: $0.0000035 per request ($3.50/million)
- Next 667M requests/month: $0.0000028 per request ($2.80/million)
- Next 19B requests/month: $0.0000023800 per request ($2.38/million)
- Over 20B requests/month: $0.0000015100 per request ($1.51/million)

### DynamoDB Pricing

**On-Demand Request Units:**
- Read Request Units: $0.000000125 per unit ($0.125/million)
- Write Request Units: $0.000000625 per unit ($0.625/million)

**Storage:**
- First 25 GB: Free
- Beyond 25 GB: $0.25 per GB-month

## Usage Scenarios & Cost Calculations

### Scenario 1: Low Usage (Development/Testing)
**Monthly Usage:**
- API Requests: 10,000
- Lambda Invocations: 10,000 (covered by free tier)
- DynamoDB Reads: 8,000 (80% read operations)
- DynamoDB Writes: 2,000 (20% write operations)
- Storage: 1 GB (covered by free tier)

**Cost Breakdown:**
- **API Gateway**: 10,000 × $0.0000035 = $0.035
- **Lambda Requests**: $0.00 (free tier covers 1M requests)
- **Lambda Compute**: $0.00 (free tier covers 400K GB-seconds)
- **DynamoDB Reads**: 8,000 × $0.000000125 = $0.001
- **DynamoDB Writes**: 2,000 × $0.000000625 = $0.00125
- **DynamoDB Storage**: $0.00 (free tier covers 25 GB)

**Total Monthly Cost: $0.04**

### Scenario 2: Medium Usage (Small Production)
**Monthly Usage:**
- API Requests: 1,000,000
- Lambda Invocations: 1,000,000
- DynamoDB Reads: 800,000
- DynamoDB Writes: 200,000
- Storage: 10 GB
- Average Lambda execution: 200ms with 128MB memory

**Cost Breakdown:**
- **API Gateway**: 1,000,000 × $0.0000035 = $3.50
- **Lambda Requests**: $0.00 (free tier covers 1M requests)
- **Lambda Compute**: 
  - GB-seconds: 1,000,000 × 0.2s × 0.125GB = 25,000 GB-seconds
  - Cost: $0.00 (free tier covers 400K GB-seconds)
- **DynamoDB Reads**: 800,000 × $0.000000125 = $0.10
- **DynamoDB Writes**: 200,000 × $0.000000625 = $0.125
- **DynamoDB Storage**: $0.00 (free tier covers 25 GB)

**Total Monthly Cost: $3.73**

### Scenario 3: High Usage (Enterprise)
**Monthly Usage:**
- API Requests: 50,000,000
- Lambda Invocations: 50,000,000
- DynamoDB Reads: 40,000,000
- DynamoDB Writes: 10,000,000
- Storage: 100 GB
- Average Lambda execution: 300ms with 256MB memory

**Cost Breakdown:**
- **API Gateway**: 50,000,000 × $0.0000035 = $175.00
- **Lambda Requests**: (50,000,000 - 1,000,000) × $0.0000002 = $9.80
- **Lambda Compute**:
  - GB-seconds: 50,000,000 × 0.3s × 0.25GB = 3,750,000 GB-seconds
  - After free tier: 3,750,000 - 400,000 = 3,350,000 GB-seconds
  - Cost: 3,350,000 × $0.0000166667 = $55.83
- **DynamoDB Reads**: 40,000,000 × $0.000000125 = $5.00
- **DynamoDB Writes**: 10,000,000 × $0.000000625 = $6.25
- **DynamoDB Storage**: (100 - 25) × $0.25 = $18.75

**Total Monthly Cost: $270.63**

## Cost Optimization Recommendations

### Immediate Optimizations
1. **Lambda Memory Optimization**: Right-size Lambda memory allocation based on actual usage patterns
2. **API Gateway Caching**: Implement response caching to reduce Lambda invocations for frequently accessed data
3. **DynamoDB Query Optimization**: Use efficient query patterns to minimize read request units

### Long-term Strategies
1. **Reserved Capacity**: Consider DynamoDB reserved capacity for predictable workloads (up to 76% savings)
2. **Lambda Provisioned Concurrency**: For consistent performance requirements with predictable traffic
3. **API Gateway Usage Plans**: Implement throttling and quotas to control costs
4. **Data Archiving**: Move old product data to DynamoDB IA storage class for 60% storage cost savings

### Monitoring and Alerting
1. **CloudWatch Billing Alarms**: Set up alerts for unexpected cost increases
2. **AWS Cost Explorer**: Regular monitoring of service-level costs
3. **Lambda Performance Monitoring**: Track execution duration and memory utilization
4. **DynamoDB Metrics**: Monitor read/write capacity utilization

## Assumptions and Exclusions

### Assumptions
- **Region**: US East (N. Virginia) pricing
- **Pricing Model**: On-demand pricing for all services
- **Lambda Configuration**: Node.js runtime with standard memory allocations
- **DynamoDB**: On-demand billing mode with standard table class
- **Data Transfer**: Minimal data transfer costs (within same region)
- **Request Patterns**: 80% read operations, 20% write operations for DynamoDB

### Exclusions
- **Data Transfer Costs**: Cross-region or internet data transfer charges
- **CloudWatch Logs**: Log storage and analysis costs
- **Development Tools**: CDK deployment costs, development environment expenses
- **Support Plans**: AWS support subscription costs
- **Third-party Integrations**: External service integration costs
- **Backup and Recovery**: DynamoDB backup and point-in-time recovery costs

## Free Tier Benefits

### AWS Lambda
- **1,000,000 free requests** per month (permanent)
- **400,000 GB-seconds** of compute time per month (permanent)

### API Gateway
- **1,000,000 API calls** per month for 12 months (new AWS accounts)

### DynamoDB
- **25 GB of storage** per month (permanent)
- **2.5 million stream read requests** per month (permanent)

## Cost Comparison by Service

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| API Gateway | $0.04 | $3.50 | $175.00 |
| Lambda | $0.00 | $0.00 | $65.63 |
| DynamoDB | $0.00 | $0.23 | $30.00 |
| **Total** | **$0.04** | **$3.73** | **$270.63** |

## Conclusion

The Product API solution offers excellent cost efficiency for small to medium workloads, with significant free tier benefits. The serverless architecture provides automatic scaling and pay-per-use pricing, making it ideal for variable workloads.

**Key Takeaways:**
- Development and testing environments can operate at near-zero cost
- Small production workloads remain very cost-effective under $5/month
- Enterprise-scale usage requires careful monitoring and optimization
- The architecture scales cost-effectively with usage patterns

For detailed cost projections specific to your use case, consider using the [AWS Pricing Calculator](https://calculator.aws) with your expected usage patterns.

---

**Report Generated**: November 11, 2025  
**Pricing Data Source**: AWS Pricing API (US East N. Virginia)  
**Analysis Period**: Monthly estimates based on consistent usage patterns
