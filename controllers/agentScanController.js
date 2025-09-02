const Response = require("../classes/Response");
const {
  AgentScan,
  AgentScanCategoryMapping,
  ScanCategories,
} = require("../config/db");
const AGENT_SCAN_CONSTANTS_STATUS = require("../constants/agentScanContents");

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

    res
      .status(201)
      .send(
        Response.sendResponse(
          true,
          response,
          AGENT_SCAN_CONSTANTS_STATUS.AGENT_SCAN_CREATED,
          201
        )
      );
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
