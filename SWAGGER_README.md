# Swagger API Documentation

## Overview
This project now includes comprehensive Swagger API documentation for all endpoints. The documentation is automatically generated from JSDoc comments in the route files.

## Accessing Swagger UI

### Local Development
1. Start the server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:3000/api-docs
   ```

### Production
Replace `localhost:3000` with your production server URL:
```
https://your-production-url.com/api-docs
```

## API Endpoints Documentation

The Swagger UI provides interactive documentation for all the following API categories:

### 1. Agent Config (`/api/agent-config`)
- `POST /create-agent-config` - Create a new agent configuration
- `GET /get-agent-config/{id}` - Get agent configuration by ID
- `GET /` - Get all agent configurations
- `PUT /update-agent-config/{id}` - Update agent configuration by ID
- `DELETE /delete-agent-config/{id}` - Delete agent configuration by ID

### 2. Agent (`/api/agent`)
- `POST /create-agent` - Create a new agent

### 3. Scan Categories (`/api/scan-cat`)
- `POST /create-scan-cat` - Create a new scan category
- `GET /get-scan-cat/{id}` - Get scan category by ID
- `GET /` - Get all scan categories
- `PUT /update-scan-cat/{id}` - Update scan category by ID
- `DELETE /delete-scan-cat/{id}` - Delete scan category by ID

### 4. Agent Scan (`/api/agent-scan`)
- `POST /create-agent-scan` - Create a new agent scan

### 5. Scan Result (`/api/scan-result`)
- `POST /create-scan-result` - Create a new scan result

### 6. OpenAI (`/api/open-ai`)
- `POST /create-openai` - Create OpenAI metadata configuration

### 7. AWS Bedrock (`/api/aws-bedrock`)
- `POST /create-aws-bedrock` - Create AWS Bedrock metadata configuration

### 8. Custom (`/api/custom`)
- `POST /create-custom` - Create custom metadata configuration

### 9. Databricks (`/api/databricks`)
- `POST /create-databricks` - Create Databricks metadata configuration

### 10. Cron Jobs (`/api/cron`)
- `POST /trigger-scan-processing` - Manually trigger agent scan processing
- `GET /pending-scans` - Get pending agent scans

## Features

### Interactive Testing
- Test API endpoints directly from the Swagger UI
- View request/response examples
- See all possible response codes and their meanings

### Schema Documentation
- Complete data models for all request/response objects
- Validation rules and constraints
- Example values for all fields

### Response Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## Customization

The Swagger configuration is located in `config/swagger.js`. You can modify:
- API information (title, version, description)
- Server URLs
- Schema definitions
- Response templates

## Adding New Endpoints

To add Swagger documentation for new endpoints:

1. Add JSDoc comments above your route definitions using the `@swagger` tag
2. Follow the existing pattern for request/response schemas
3. Use the predefined schemas from `config/swagger.js` when possible
4. Test your documentation in the Swagger UI

## Example JSDoc Comment

```javascript
/**
 * @swagger
 * /api/your-endpoint:
 *   post:
 *     summary: Your endpoint summary
 *     tags: [Your Tag]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               field1:
 *                 type: string
 *                 example: "example value"
 *     responses:
 *       200:
 *         description: Success response
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 */
```

## Troubleshooting

If the Swagger UI is not loading:
1. Check that the server is running
2. Verify the `/api-docs` route is accessible
3. Check browser console for any JavaScript errors
4. Ensure all route files are properly imported in `routes/index.js`

### Common Issues:

**Duplicate `/api` in URLs:**
- If you see URLs like `http://localhost:3000/api/api/endpoint`, this was a configuration issue
- The server URL in Swagger config should be `http://localhost:3000` (without `/api`)
- Route paths in JSDoc comments should include `/api` prefix
- This has been fixed in the current configuration

**404 Errors:**
- Make sure the server is running on the correct port
- Check that routes are properly defined in `routes/index.js`
- Verify the API endpoints are accessible at `http://localhost:3000/api/`
