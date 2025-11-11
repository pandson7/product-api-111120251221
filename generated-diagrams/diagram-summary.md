# Product API Architecture Diagram

## Generated Diagram
- **File**: `product-api-architecture.png`
- **Location**: `/home/pandson/echo-architect-artifacts/product-api-111120251221/generated-diagrams/`

## Architecture Components

### 1. Client Layer
- **User**: Represents external clients making API requests

### 2. API Layer
- **API Gateway**: RESTful API endpoints handling:
  - GET /products (retrieve all products)
  - GET /products/{id} (retrieve specific product)
  - CORS configuration
  - Request/response transformation

### 3. Compute Layer
- **Lambda Functions**:
  - **GetProducts**: Retrieves all products from DynamoDB
  - **GetProductById**: Retrieves specific product by ID
  - Node.js runtime for both functions

### 4. Data Layer
- **DynamoDB Table**: 
  - Table Name: Products
  - Partition Key: productId (String)
  - On-demand billing mode
  - Stores product data with flexible JSON schema

## Data Flow
1. Client sends HTTP request to API Gateway
2. API Gateway routes request to appropriate Lambda function
3. Lambda function queries DynamoDB table
4. Response flows back through API Gateway to client

## Key Features
- Serverless architecture using AWS managed services
- RESTful API design
- NoSQL database for flexible product schema
- Infrastructure as Code deployment with CDK
