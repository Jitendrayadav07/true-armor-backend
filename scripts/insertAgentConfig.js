const { sequelize } = require("../config/db");
const AgentConfig = require("../models/agentConfig");

const agentConfig = [
  { name: "openai" },
  { name: "aws_bedrock" },
  { name: "custom" },
  { name: "databricks"}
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