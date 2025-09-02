const express = require("express");
const router = express.Router();
const agentSchemaValidation = require("../validations/agentValidation");
const agentController = require("../controllers/agentController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

router.post("/create-agent",
    JoiMiddleWare(agentSchemaValidation.createAgentSchema,'body'), 
    agentController.handleCreateAgent);

module.exports = router;