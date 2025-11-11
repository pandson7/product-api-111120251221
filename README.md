# Product API - Serverless REST API with DynamoDB

A serverless REST API built with AWS Lambda, API Gateway, and DynamoDB for managing product specifications with flexible JSON schema support.

## 🏗️ Architecture

This project implements a serverless architecture using:
- **AWS API Gateway** - RESTful API endpoints
- **AWS Lambda** - Serverless compute functions
- **Amazon DynamoDB** - NoSQL database for flexible product data
- **AWS CDK** - Infrastructure as Code

![Architecture Diagram](generated-diagrams/product-api-architecture.png)

## 🚀 Features

- **Flexible JSON Schema**: Store any product attributes without rigid schema constraints
- **RESTful API**: Standard HTTP methods for CRUD operations
- **Serverless**: Auto-scaling, pay-per-use architecture
- **Infrastructure as Code**: Reproducible deployments with AWS CDK
- **Sample Data**: Pre-populated test data for immediate testing

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/products` | List all products with pagination |
| GET | `/products/{id}` | Get specific product by ID |
| POST | `/products` | Create new product |
| PUT | `/products/{id}` | Update existing product |
| DELETE | `/products/{id}` | Delete product |

## 🛠️ Project Structure

```
product-api-111120251221/
├── cdk/                          # CDK Infrastructure code
│   ├── lib/cdk-stack.ts         # Main CDK stack definition
│   ├── bin/cdk.ts               # CDK app entry point
│   └── test/                    # CDK tests
├── src/                         # Lambda function source code
│   ├── get-products/            # List products function
│   └── get-product-by-id/       # Get single product function
├── generated-diagrams/          # Architecture diagrams
├── pricing/                     # Cost analysis
├── specs/                       # Requirements and design docs
├── template.yaml               # SAM template
├── sample-data.json           # Test data
└── jira-stories-summary.md    # Project management stories
```

## 🚀 Quick Start

### Prerequisites
- AWS CLI configured with appropriate permissions
- Node.js 18+ installed
- AWS CDK CLI installed (`npm install -g aws-cdk`)

### Deployment

1. **Clone and navigate to the project**:
   ```bash
   cd product-api-111120251221
   ```

2. **Install CDK dependencies**:
   ```bash
   cd cdk
   npm install
   ```

3. **Deploy the infrastructure**:
   ```bash
   cdk bootstrap  # First time only
   cdk deploy
   ```

4. **Load sample data**:
   ```bash
   cd ..
   node insert-data.js
   ```

### Alternative SAM Deployment

```bash
sam build
sam deploy --guided
```

## 📊 Sample Data

The project includes sample product data with various specifications:

```json
{
  "id": "PROD001",
  "name": "Wireless Bluetooth Headphones",
  "category": "Electronics",
  "price": 99.99,
  "specifications": {
    "battery_life": "30 hours",
    "connectivity": "Bluetooth 5.0",
    "weight": "250g"
  }
}
```

## 🧪 Testing

### Using curl

```bash
# Get all products
curl https://your-api-gateway-url/products

# Get specific product
curl https://your-api-gateway-url/products/PROD001

# Create new product
curl -X POST https://your-api-gateway-url/products \
  -H "Content-Type: application/json" \
  -d '{"name":"New Product","category":"Test","price":19.99}'
```

### Using the AWS Console
- Navigate to API Gateway in AWS Console
- Find your deployed API
- Use the Test feature for each endpoint

## 💰 Cost Analysis

Estimated monthly costs for moderate usage:
- **API Gateway**: ~$3.50 per million requests
- **Lambda**: ~$0.20 per million requests (100ms avg)
- **DynamoDB**: ~$1.25 per million read/write requests
- **Total**: ~$5-10/month for typical usage

See [pricing/cost-analysis.md](pricing/cost-analysis.md) for detailed breakdown.

## 📁 Key Files

- **`cdk/lib/cdk-stack.ts`** - Main infrastructure definition
- **`src/get-products/index.js`** - List products Lambda function
- **`src/get-product-by-id/index.js`** - Get single product Lambda function
- **`template.yaml`** - SAM template for alternative deployment
- **`sample-data.json`** - Test data for the API
- **`insert-data.js`** - Script to populate sample data

## 🔧 Configuration

### Environment Variables
- `PRODUCTS_TABLE_NAME` - DynamoDB table name (auto-configured)
- `AWS_REGION` - AWS region for deployment

### DynamoDB Table Schema
- **Partition Key**: `id` (String)
- **Attributes**: Flexible JSON structure for product specifications

## 📈 Monitoring

The stack includes:
- CloudWatch Logs for Lambda functions
- API Gateway access logs
- DynamoDB metrics
- X-Ray tracing (optional)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For issues and questions:
1. Check the [troubleshooting guide](specs/tasks.md)
2. Review CloudWatch logs
3. Verify IAM permissions
4. Check DynamoDB table configuration

## 📚 Additional Resources

- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)
- [AWS Lambda Best Practices](https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html)
- [DynamoDB Developer Guide](https://docs.aws.amazon.com/dynamodb/latest/developerguide/)
- [API Gateway Documentation](https://docs.aws.amazon.com/apigateway/)

---

**Built with ❤️ using AWS Serverless Technologies**
