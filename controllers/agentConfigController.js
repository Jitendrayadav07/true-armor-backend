const Response = require("../classes/Response");
const { AgentConfig } = require("../config/db");
const AGENT_CONFIG_CONSTANTS_STATUS = require("../constants/agentConfigContents");


const handleCreateAgentConfig = async (req, res) => {
    try {
      let { name } = req.body
      let agentConfigName = await AgentConfig.findOne({where: {name: name }});
      if (agentConfigName) {
          return res.status(400).send(Response.sendResponse(false, null, AGENT_CONFIG_CONSTANTS_STATUS.AGENT_CONFIG_ALREADY_EXISTS, 400));
      }
      let response = await AgentConfig.create({ name: name });
      res.status(201).send(Response.sendResponse(true,response,AGENT_CONFIG_CONSTANTS_STATUS.AGENT_CONFIG_CREATED,201));
      } catch (error) {
        res.status(500).json(Response.sendResponse(false, null, AGENT_CONFIG_CONSTANTS_STATUS.ERROR_OCCURED, 500));
      } 
};

const getAgentConfigById = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await AgentConfig.findByPk(id);
    res.status(200).send(Response.sendResponse(true,response,AGENT_CONFIG_CONSTANTS_STATUS.AGENT_CONFIG_FETCHED,200));
  } catch (error) {
    res.status(500).json(Response.sendResponse(false, null, AGENT_CONFIG_CONSTANTS_STATUS.ERROR_OCCURED, 500));
  }
};

const getAgentConfigs = async (req, res) => { 
  try {
    const response = await AgentConfig.findAll();
    res.status(200).send(Response.sendResponse(true,response,AGENT_CONFIG_CONSTANTS_STATUS.AGENT_CONFIG_FETCHED_ALL,200));
  } catch (error) {
    res.status(500).json(Response.sendResponse(false, null, AGENT_CONFIG_CONSTANTS_STATUS.ERROR_OCCURED, 500));
  }
};  

const handleUpdateAgentConfig = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const response = await AgentConfig.update({ name }, { where: { id } });
    res.status(200).send(Response.sendResponse(true,response,AGENT_CONFIG_CONSTANTS_STATUS.AGENT_CONFIG_UPDATED,200));
  } catch (error) {
    res.status(500).json(Response.sendResponse(false, null, AGENT_CONFIG_CONSTANTS_STATUS.ERROR_OCCURED, 500));
  }
};

const handleDeleteAgentConfig = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await AgentConfig.destroy({ where: { id } });
    res.status(200).send(Response.sendResponse(true,response,AGENT_CONFIG_CONSTANTS_STATUS.AGENT_CONFIG_DELETED,200));
  } catch (error) {
    res.status(500).json(Response.sendResponse(false, null, AGENT_CONFIG_CONSTANTS_STATUS.ERROR_OCCURED, 500));
  }
};  
module.exports = { handleCreateAgentConfig, getAgentConfigById, getAgentConfigs, handleUpdateAgentConfig, handleDeleteAgentConfig };