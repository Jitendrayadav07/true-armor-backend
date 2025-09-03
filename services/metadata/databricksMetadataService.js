const DatabricksMetadata = require("../../models/databricksMetadata");

async function createDatabricksMetadata(agentId, metadata) {
  return await DatabricksMetadata.create({
    agent_id : agentId,
    assistant_id: metadata.assistant_id || null,
    secret_key: metadata.secret_key || null,
    access_key: metadata.access_key || null,
    response_format: metadata.response_format || null,
    headers: metadata.headers || null,
    url: metadata.url || null,
  });
}

module.exports = { createDatabricksMetadata };
