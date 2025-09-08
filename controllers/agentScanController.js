const Response = require("../classes/Response");
const { AgentScan,OpenAIMetaData,AwsBedrock,customMetadata,databricksMetadata,AgentScanCategoryMapping,ScanCategories,Agent, AgentConfig, sequelize} = require("../config/db");
const AGENT_SCAN_CONSTANTS_STATUS = require("../constants/agentScanContents");
const { getAgentConfigName } = require("../services/getAgentConfigName");
const { getExistingScanCategories, validateScanCategoryIds, createAgentScanCategoryMappings } = require("../services/scanCategoriesService");
const { getEnrichedAgentScanData, checkScheduledTime } = require("../services/agentScanService");
const { sendToQueue } = require("../utils/rabbitmq");

const handleCreateAgentScan = async (req, res) => {
  try {
    const { agent_id, frequency, start_date, time_zone, time, scan_ids } = req.body;

    if (!agent_id) {
      return res
        .status(400)
        .json(Response.sendResponse(false, null, "Agent ID is required", 400));
    }

    const response = await AgentScan.create({agent_id,frequency,start_date,time_zone,time});

    if (scan_ids && Array.isArray(scan_ids) && scan_ids.length > 0) {
      const existingCategories = await getExistingScanCategories(scan_ids);
      const invalidIds = validateScanCategoryIds(scan_ids, existingCategories);
      if (invalidIds.length > 0) {
        return res.status(400).json(Response.sendResponse(false,null,`Invalid scan category IDs: ${invalidIds.join(", ")}`,400));
      }
      await createAgentScanCategoryMappings(scan_ids, response.id);
    }

      const { isTimeReached, scheduledDateTime, now } = checkScheduledTime(start_date, time, time_zone);
      console.log("scheduledDateTime", scheduledDateTime);
      console.log("now", now);
      
      if (isTimeReached) {
        const agent_data = await getEnrichedAgentScanData(response.id);
        await sendToQueue("agent_scan_queue", agent_data);
        return res.status(201).send(Response.sendResponse(true,agent_data,AGENT_SCAN_CONSTANTS_STATUS.AGENT_SCAN_CREATED,201));
      } else {
        return res.status(200).send(Response.sendResponse(true,null,"Scan start time has not been reached yet",200));
      }
  } catch (error) {
    console.error("Error creating agent scan:", error);
    res.status(500).json(Response.sendResponse(false,null,AGENT_SCAN_CONSTANTS_STATUS.ERROR_OCCURED,500));
  }
};

module.exports = { handleCreateAgentScan };
