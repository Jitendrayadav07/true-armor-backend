const express = require("express");
const router = express.Router();
const agentConfigValidation = require("../validations/agentConfigValidation");
const agentConfigController = require("../controllers/agentConfigController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

/**
 * @swagger
 * /api/agent-config/create-agent-config:
 *   post:
 *     summary: Create a new agent configuration
 *     tags: [Agent Config]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Default Agent Config"
 *                 description: Name of the agent configuration
 *     responses:
 *       201:
 *         description: Agent configuration created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/AgentConfig'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/create-agent-config",
    JoiMiddleWare(agentConfigValidation.createAgentConfig,'body'), 
    agentConfigController.handleCreateAgentConfig);

/**
 * @swagger
 * /api/agent-config/get-agent-config/{id}:
 *   get:
 *     summary: Get agent configuration by ID
 *     tags: [Agent Config]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Agent configuration ID
 *     responses:
 *       200:
 *         description: Agent configuration retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/AgentConfig'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get("/get-agent-config/:id", agentConfigController.getAgentConfigById);

/**
 * @swagger
 * /api/agent-config:
 *   get:
 *     summary: Get all agent configurations
 *     tags: [Agent Config]
 *     responses:
 *       200:
 *         description: Agent configurations retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/AgentConfig'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get("/", agentConfigController. getAgentConfigs);

/**
 * @swagger
 * /api/agent-config/update-agent-config/{id}:
 *   put:
 *     summary: Update agent configuration by ID
 *     tags: [Agent Config]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Agent configuration ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Agent Config"
 *                 description: Updated name of the agent configuration
 *     responses:
 *       200:
 *         description: Agent configuration updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         type: integer
 *                         example: 1
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.put("/update-agent-config/:id",
    JoiMiddleWare(agentConfigValidation.updateAgentConfig,'body'),  
    agentConfigController.handleUpdateAgentConfig);

/**
 * @swagger
 * /api/agent-config/delete-agent-config/{id}:
 *   delete:
 *     summary: Delete agent configuration by ID
 *     tags: [Agent Config]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Agent configuration ID
 *     responses:
 *       200:
 *         description: Agent configuration deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: integer
 *                       example: 1
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.delete("/delete-agent-config/:id", agentConfigController.handleDeleteAgentConfig);


module.exports = router;