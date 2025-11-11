const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');
const fs = require('fs');

const client = new DynamoDBClient({ region: 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(client);

async function insertSampleData() {
    try {
        const sampleData = JSON.parse(fs.readFileSync('sample-data.json', 'utf8'));
        
        for (const product of sampleData) {
            const command = new PutCommand({
                TableName: 'Products-111120251221',
                Item: product
            });
            
            await docClient.send(command);
            console.log(`Inserted product: ${product.productId}`);
        }
        
        console.log('All sample data inserted successfully!');
    } catch (error) {
        console.error('Error inserting data:', error);
    }
}

insertSampleData();
