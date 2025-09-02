const Response = require("../classes/Response");
const { Agent } = require("../config/db");
const AGENT_CONSTANTS_STATUS = require("../constants/agentController");

const handleCreateAgent = async (req, res) => {
    try {
        const { name , description , agent_config_type_id , tenant_id } = req.body 
        const response = await Agent.create({ name , description , agent_config_type_id , tenant_id });
        res.status(201).send(Response.sendResponse(true,response,AGENT_CONSTANTS_STATUS.AGENT_CREATED,201));
      } catch (error) {
        res.status(500).json(Response.sendResponse(false, null, AGENT_CONSTANTS_STATUS.ERROR_OCCURED, 500));
      } 
};

module.exports = { handleCreateAgent };