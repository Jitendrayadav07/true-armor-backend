const Response = require("../classes/Response");
const { AgentScan,OpenAIMetaData,AwsBedrock,customMetadata,databricksMetadata,AgentScanCategoryMapping,ScanCategories,Agent, AgentConfig, sequelize} = require("../config/db");
const AGENT_SCAN_CONSTANTS_STATUS = require("../constants/agentScanContents");
const { getAgentConfigName } = require("../services/getAgentConfigName");
const { sendToQueue } = require("../utils/rabbitmq");

const handleCreateAgentScan = async (req, res) => {
  try {
    const { agent_id, frequency, start_date, time_zone, time, scan_ids } = req.body;

    if (!agent_id) {
      return res
        .status(400)
        .json(Response.sendResponse(false, null, "Agent ID is required", 400));
    }

    // First, create the agent_scan record
    const response = await AgentScan.create({agent_id,frequency,start_date,time_zone,time});

    if (scan_ids && Array.isArray(scan_ids) && scan_ids.length > 0) {
      const existingCategories = await ScanCategories.findAll({
        where: { id: scan_ids },
        attributes: ["id"],
      });

      const existingIds = existingCategories.map((cat) => cat.id);
      const invalidIds = scan_ids.filter((id) => !existingIds.includes(id));
      if (invalidIds.length > 0) {
        return res
          .status(400)
          .json(
            Response.sendResponse(
              false,
              null,
              `Invalid scan category IDs: ${invalidIds.join(", ")}`,
              400
            )
          );
      }

      // Create mappings using bulkCreate for better performance
      const mappingData = scan_ids.map((scan_id) => ({
        agent_scan_id: response.id,
        sc_id: scan_id,
      }));

      await AgentScanCategoryMapping.bulkCreate(mappingData);
    }

      // 🕒 Check datetime condition
    const scheduledDateTime = new Date(`${start_date}T${time}`);
    console.log("scheduledDateTime",scheduledDateTime)
    const now = new Date();
    console.log("now",now)
    if (now >= scheduledDateTime) {
      // fetch enriched agent scan only when condition matches
      const agent_data = await AgentScan.findOne({
        where: { id: response.id },
        attributes: ["id", "agent_id", "frequency", "start_date", "time", "time_zone", "status"],
        include: [
          {
            model: Agent,
            attributes: ["id", "name", "model", "instructions"],
            include: [
              { model: AgentConfig, attributes: ["name"] },
              { model: OpenAIMetaData, attributes: ["assistant_id", "secret_key", "url"] },
              { model: AwsBedrock, attributes: ["assistant_id", "access_key", "secret_key", "url"] },
              { model: customMetadata, attributes: ["assistant_id", "secret_key", "url"] },
              { model: databricksMetadata, attributes: ["assistant_id", "url"] },
            ],
          },
          {
            model: AgentScanCategoryMapping,
            attributes: ["sc_id"],
            include: [{ model: ScanCategories, attributes: ["name"] }],
          },
        ],
      });
      await sendToQueue("agent_scan_queue", agent_data);

      return res.status(201).send(
        Response.sendResponse(
          true,
          agent_data,
          AGENT_SCAN_CONSTANTS_STATUS.AGENT_SCAN_CREATED,
          201
        )
      );
    } else {
      // if scheduled time is in the future → no data
      return res
        .status(200)
        .send(
          Response.sendResponse(
            true,
            null,
            "Scan start time has not been reached yet",
            200
          )
        );
    }
  } catch (error) {
    console.error("Error creating agent scan:", error);
    res
      .status(500)
      .json(
        Response.sendResponse(
          false,
          null,
          AGENT_SCAN_CONSTANTS_STATUS.ERROR_OCCURED,
          500
        )
      );
  }
};

module.exports = { handleCreateAgentScan };
