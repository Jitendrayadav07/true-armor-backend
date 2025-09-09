const express = require("express");
const router = express.Router();
const agentScanValidation = require("../validations/agentScanValidation");
const agentScanController = require("../controllers/agentScanController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

/**
 * @swagger
 * /api/agent-scan/create-agent-scan:
 *   post:
 *     summary: Create a new agent scan
 *     tags: [Agent Scan]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - agentId
 *               - scanCategoryId
 *             properties:
 *               agentId:
 *                 type: integer
 *                 example: 1
 *                 description: ID of the agent
 *               scanCategoryId:
 *                 type: integer
 *                 example: 1
 *                 description: ID of the scan category
 *               status:
 *                 type: string
 *                 enum: [pending, running, completed, failed]
 *                 example: "pending"
 *                 description: Status of the scan
 *     responses:
 *       201:
 *         description: Agent scan created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/AgentScan'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/create-agent-scan",
    JoiMiddleWare(agentScanValidation.createAgentScan,'body'), 
    agentScanController.handleCreateAgentScan);

module.exports = router;