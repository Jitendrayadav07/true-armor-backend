const express = require("express");
const router = express.Router();
const openAIMetadatavalidation = require("../validations/openAIValidation");
const openAiMetaDataController = require("../controllers/openAIMetaDataController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

/**
 * @swagger
 * /api/open-ai/create-openai:
 *   post:
 *     summary: Create OpenAI metadata configuration
 *     tags: [OpenAI]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - apiKey
 *               - model
 *             properties:
 *               apiKey:
 *                 type: string
 *                 example: "sk-..."
 *                 description: OpenAI API key
 *               model:
 *                 type: string
 *                 example: "gpt-3.5-turbo"
 *                 description: OpenAI model to use
 *               temperature:
 *                 type: number
 *                 example: 0.7
 *                 description: Temperature for the model
 *               maxTokens:
 *                 type: integer
 *                 example: 1000
 *                 description: Maximum tokens for the response
 *     responses:
 *       201:
 *         description: OpenAI metadata created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       description: OpenAI metadata object
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/create-openai",
    JoiMiddleWare(openAIMetadatavalidation.createOpenAISchema,'body'), 
    openAiMetaDataController.handleCreateOpenAIMetadata);

module.exports = router;
