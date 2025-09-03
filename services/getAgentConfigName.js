const { AgentConfig } = require("../config/db");

async function getAgentConfigName(agentConfigTypeId) {
  const agentConfig = await AgentConfig.findOne({
    where: { id: agentConfigTypeId },
    attributes: ["name"],
  });

  if (!agentConfig) {
    throw new Error(`Agent Config '${agentConfigTypeId}' not found`);
  }

  return agentConfig.name;
}

module.exports = {
  getAgentConfigName,
};