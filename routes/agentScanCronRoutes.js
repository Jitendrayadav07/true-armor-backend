const express = require("express");
const router = express.Router();
const { triggerAgentScanProcessing, processPendingAgentScans } = require("../services/agentScanCronService");
const Response = require("../classes/Response");

/**
 * Manual trigger endpoint to process pending agent scans
 * Useful for testing the cron functionality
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
 * Get pending scans endpoint for debugging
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
