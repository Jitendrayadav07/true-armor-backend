const express = require("express");
const router = express.Router();
const agentSchemaValidation = require("../validations/agentValidation");
const agentController = require("../controllers/agentController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

/**
 * @swagger
 * /api/agent/create-agent:
 *   post:
 *     summary: Create a new agent
 *     tags: [Agent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - agentConfigId
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Test Agent"
 *                 description: Name of the agent
 *               agentConfigId:
 *                 type: integer
 *                 example: 1
 *                 description: ID of the agent configuration
 *     responses:
 *       201:
 *         description: Agent created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Agent'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/create-agent",
    JoiMiddleWare(agentSchemaValidation.createAgentSchema,'body'), 
    agentController.handleCreateAgent);

module.exports = router;