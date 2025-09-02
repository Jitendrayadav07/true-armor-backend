const express = require("express");
const router = express.Router();
const agentConfigValidation = require("../validations/agentConfigValidation");
const agentConfigController = require("../controllers/agentConfigController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

router.post("/create-agent-config",
    JoiMiddleWare(agentConfigValidation.createAgentConfig,'body'), 
    agentConfigController.handleCreateAgentConfig);

module.exports = router;