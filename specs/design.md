# Technical Design Document

## Architecture Overview

The Product API system follows a serverless architecture using AWS services:
- **API Gateway**: RESTful API endpoints
- **Lambda Functions**: Business logic processing
- **DynamoDB**: NoSQL database for product data storage
- **CDK**: Infrastructure as Code deployment

## System Components

### API Gateway
- RESTful endpoints for product operations
- CORS configuration for cross-origin requests
- Request/response transformation
- Rate limiting and throttling

### Lambda Functions
- **GetProducts**: Retrieve all products from DynamoDB
- **GetProductById**: Retrieve specific product by ID
- **Node.js runtime** for all Lambda functions

### DynamoDB Table
- Table Name: `Products`
- Partition Key: `productId` (String)
- Flexible JSON schema for product attributes
- On-demand billing mode

## API Endpoints

### GET /products
- **Purpose**: Retrieve all products
- **Response**: Array of product objects
- **Status Codes**: 200 (success), 500 (server error)

### GET /products/{id}
- **Purpose**: Retrieve specific product by ID
- **Parameters**: `id` (path parameter)
- **Response**: Single product object
- **Status Codes**: 200 (success), 404 (not found), 500 (server error)

## Data Schema

### Product Object Structure
```json
{
  "productId": "string",
  "name": "string",
  "category": "string",
  "brand": "string",
  "price": "number",
  "description": "string",
  "attributes": {
    "flexible": "additional fields"
  }
}
```

## Sample Data
The system includes sample products covering:
- Electronics (smartphones, laptops)
- Clothing (shirts, shoes)
- Home & Garden (furniture, tools)
- Books (fiction, technical)

## Security Considerations
- API Gateway handles request validation
- Lambda functions use least privilege IAM roles
- DynamoDB access restricted to Lambda functions

## Deployment Strategy
- CDK for infrastructure deployment
- Single stack deployment
- No CI/CD pipeline required
- Local development and testing support

## Error Handling
- Consistent error response format
- Appropriate HTTP status codes
- Lambda function error logging
- API Gateway error responses
