const Response = require("../classes/Response");
const { Agent } = require("../config/db");
const AGENT_CONSTANTS_STATUS = require("../constants/agentController");
const { getAgentConfigName } = require("../services/getAgentConfigName");
const { createMetadata } = require("../services/metadataService");

const handleCreateAgent = async (req, res) => {
    try {
        const { name , description , model, instructions, agent_config_type_id , tenant_id, metadata } = req.body 
        const result = await Agent.create({ name , description , model, instructions, agent_config_type_id , tenant_id });

        const agent_config_name = await getAgentConfigName(agent_config_type_id);
        console.log("agent_config_name", agent_config_name);

        await createMetadata(agent_config_name, result.id, metadata);

        res.status(201).send(Response.sendResponse(true,{ result },AGENT_CONSTANTS_STATUS.AGENT_CREATED,201));
      } catch (error) {
        res.status(500).json(Response.sendResponse(false, null, AGENT_CONSTANTS_STATUS.ERROR_OCCURED, 500));
      } 
};

module.exports = { handleCreateAgent };