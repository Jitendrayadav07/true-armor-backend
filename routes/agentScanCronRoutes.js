const express = require("express");
const router = express.Router();
const { triggerAgentScanProcessing, processPendingAgentScans } = require("../services/agentScanCronService");
const Response = require("../classes/Response");

/**
 * @swagger
 * /api/cron/trigger-scan-processing:
 *   post:
 *     summary: Manually trigger agent scan processing
 *     tags: [Cron Jobs]
 *     description: Manual trigger endpoint to process pending agent scans. Useful for testing the cron functionality.
 *     responses:
 *       200:
 *         description: Agent scan processing triggered successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: null
 *                     message:
 *                       type: string
 *                       example: "Agent scan processing triggered successfully"
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.post("/trigger-scan-processing", async (req, res) => {
  try {
    console.log("🔧 Manual trigger requested for agent scan processing");
    await triggerAgentScanProcessing();
    
    res.status(200).json(
      Response.sendResponse(
        true, 
        null, 
        "Agent scan processing triggered successfully", 
        200
      )
    );
  } catch (error) {
    console.error("❌ Error in manual trigger:", error);
    res.status(500).json(
      Response.sendResponse(
        false, 
        null, 
        "Error triggering agent scan processing", 
        500
      )
    );
  }
});

/**
 * @swagger
 * /api/cron/pending-scans:
 *   get:
 *     summary: Get pending agent scans
 *     tags: [Cron Jobs]
 *     description: Get pending scans endpoint for debugging and monitoring
 *     responses:
 *       200:
 *         description: Pending scans retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Success'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         count:
 *                           type: integer
 *                           example: 5
 *                           description: Number of pending scans
 *                         scans:
 *                           type: array
 *                           items:
 *                             $ref: '#/components/schemas/AgentScan'
 *                           description: Array of pending scan objects
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
router.get("/pending-scans", async (req, res) => {
  try {
    const { getPendingAgentScans } = require("../services/agentScanService");
    const pendingScans = await getPendingAgentScans();
    
    res.status(200).json(
      Response.sendResponse(
        true, 
        { count: pendingScans.length, scans: pendingScans }, 
        "Pending scans retrieved successfully", 
        200
      )
    );
  } catch (error) {
    console.error("❌ Error getting pending scans:", error);
    res.status(500).json(
      Response.sendResponse(
        false, 
        null, 
        "Error getting pending scans", 
        500
      )
    );
  }
});

module.exports = router;
