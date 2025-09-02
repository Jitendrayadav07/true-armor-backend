const { sequelize } = require("../config/db");
const AgentConfig = require("../models/agentConfig");

const agentConfig = [
  { name: "OpenAI" },
  { name: "AWS Bedrock" },
  { name: "Custom" },
  { name: "DataBricks"}
];

const insertAgentConfig = async () => {
  try {
    await sequelize.sync();
    await AgentConfig.bulkCreate(agentConfig, { ignoreDuplicates: true });
    console.log("Agent Config inserted successfully");
  } catch (error) {
    console.error("Error inserting agent config:", error);
  } finally {
    await sequelize.close();
  }
};

insertAgentConfig();