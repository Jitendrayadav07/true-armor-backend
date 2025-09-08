// index.js
const express = require("express");
const router = express.Router();

// Import route handlers
const agentConfigRoutes = require("./agentConfigRoutes");
const agentRoutes = require("./agentRoutes");
const awsBedrockRoutes = require("./awsBedrockRoutes");
const customRoutes = require("./customRoutes");
const databricksRoutes = require("./databricksRoutes");
const openAIRoutes = require("./openAIRoutes");
const scanCategoriesRoutes = require("./scanCategoriesRoutes");
const agentScanRoutes = require("./agentScanRoutes");
const scanResultRoutes = require("./scanResultRoutes");
const agentScanCronRoutes = require("./agentScanCronRoutes");

// Register route handlers
router.use("/agent-config",agentConfigRoutes);
router.use("/agent", agentRoutes);
router.use("/open-ai", openAIRoutes);
router.use("/aws-bedrock", awsBedrockRoutes);
router.use("/custom", customRoutes);
router.use("/databricks", databricksRoutes);
router.use("/scan-cat", scanCategoriesRoutes);
router.use("/agent-scan", agentScanRoutes);
router.use("/scan-result", scanResultRoutes);
router.use("/cron", agentScanCronRoutes);

module.exports = router;