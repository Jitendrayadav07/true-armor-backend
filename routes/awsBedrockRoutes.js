const express = require("express");
const router = express.Router();
const awsBedrockValidation = require("../validations/awsBedrockValidation");
const awsBedrockController = require("../controllers/awsBedrockMetaDataController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

/**
 * @swagger
 * /api/aws-bedrock/create-aws-bedrock:
 *   post:
 *     summary: Create AWS Bedrock metadata configuration
 *     tags: [AWS Bedrock]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - accessKeyId
 *               - secretAccessKey
 *               - region
 *               - modelId
 *             properties:
 *               accessKeyId:
 *                 type: string
 *                 example: "AKIA..."
 *                 description: AWS access key ID
 *               secretAccessKey:
 *                 type: string
 *                 example: "secret..."
 *                 description: AWS secret access key
 *               region:
 *                 type: string
 *                 example: "us-east-1"
 *                 description: AWS region
 *               modelId:
 *                 type: string
 *                 example: "anthropic.claude-3-sonnet-20240229-v1:0"
 *                 description: Bedrock model ID
 *     responses:
 *       201:
 *         description: AWS Bedrock metadata created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       description: AWS Bedrock metadata object
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/create-aws-bedrock",
    JoiMiddleWare(awsBedrockValidation.createAwsBedrockSchema,'body'), 
    awsBedrockController.handleCreateAwsBedrockMetadata);

module.exports = router;
