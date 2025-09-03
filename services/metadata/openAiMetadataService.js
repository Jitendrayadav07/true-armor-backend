const OpenAiConfigMetaData = require("../../models/openAIConfigMetadata");

async function createOpenAiMetadata(agentId, metadata) {
  return await OpenAiConfigMetaData.create({
    agent_id : agentId,
    assistant_id: metadata.assistant_id || null,
    secret_key: metadata.secret_key || null,
    access_key: metadata.access_key || null,
    response_format: metadata.response_format || null,
    headers: metadata.headers || null,
    url: metadata.url || null,
  });
}

module.exports = { createOpenAiMetadata };
