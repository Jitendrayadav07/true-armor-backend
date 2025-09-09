const express = require("express");
const router = express.Router();
const customValidation = require("../validations/customeValidation");
const customController = require("../controllers/customMetaDataController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

/**
 * @swagger
 * /api/custom/create-custom:
 *   post:
 *     summary: Create custom metadata configuration
 *     tags: [Custom]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - config
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Custom Provider"
 *                 description: Name of the custom provider
 *               config:
 *                 type: object
 *                 example: {"endpoint": "https://api.example.com", "apiKey": "custom-key"}
 *                 description: Custom configuration object
 *               description:
 *                 type: string
 *                 example: "Custom AI provider configuration"
 *                 description: Description of the custom provider
 *     responses:
 *       201:
 *         description: Custom metadata created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       description: Custom metadata object
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/create-custom",
    JoiMiddleWare(customValidation.createCustomSchema,'body'), 
    customController.handleCreateCustomMetadata);

module.exports = router;
