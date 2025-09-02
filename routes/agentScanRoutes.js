const express = require("express");
const router = express.Router();
const agentScanValidation = require("../validations/agentScanValidation");
const agentScanController = require("../controllers/agentScanController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

router.post("/create-agent-scan",
    JoiMiddleWare(agentScanValidation.createAgentScan,'body'), 
    agentScanController.handleCreateAgentScan);

module.exports = router;