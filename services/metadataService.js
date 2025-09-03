const { createOpenAiMetadata } = require("./metadata/openAiMetadataService");
const { createAwsBedrockMetadata } = require("./metadata/awsBedrockMetadataService");
const { createCustomMetadata } = require("./metadata/customMetadataService");
const { createDatabricksMetadata } = require("./metadata/databricksMetadataService");

async function createMetadata(agentConfigName, agentId, metadata) {
  const provider = agentConfigName.toLowerCase();

  switch (provider) {
    case "openai":
      return await createOpenAiMetadata(agentId, metadata);
    case "aws_bedrock":
      return await createAwsBedrockMetadata(agentId, metadata);
    case "custom":
      return await createCustomMetadata(agentId, metadata);
    case "databricks":
      return await createDatabricksMetadata(agentId, metadata);
    default:
      throw new Error(`Unsupported agent config type: ${agentConfigName}`);
  }
}

module.exports = { createMetadata };
