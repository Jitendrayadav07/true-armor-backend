const { AgentScan, Agent, AgentConfig, OpenAIMetaData, AwsBedrock, customMetadata, databricksMetadata, AgentScanCategoryMapping, ScanCategories, sequelize } = require("../config/db");

/**
 * Get enriched agent scan data with all related information
 * @param {number} agentScanId - The agent scan ID
 * @returns {Promise<Object>} Enriched agent scan data with all includes
 */
const getEnrichedAgentScanData = async (agentScanId) => {
  try {
    const agentData = await AgentScan.findOne({
      where: { id: agentScanId },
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
    return agentData;
  } catch (error) {
    throw new Error(`Error fetching enriched agent scan data: ${error.message}`);
  }
};

/**
 * Check if the scheduled time has been reached
 * @param {string} startDate - Start date string
 * @param {string} time - Time string
 * @param {string} timeZone - Timezone string (optional)
 * @returns {Object} Object containing isTimeReached boolean and scheduledDateTime
 */
const checkScheduledTime = (startDate, time, timeZone = null) => {
  // Convert start_date to proper date format (YYYY-MM-DD)
  const dateStr = startDate instanceof Date ? startDate.toISOString().split('T')[0] : startDate.split('T')[0];
  
  // Create scheduled datetime string
  const scheduledDateTimeStr = `${dateStr}T${time}`;
  
  // Create a date object and convert to UTC for comparison
  let scheduledDateTime;
  if (timeZone) {
    // Use timezone-aware conversion
    const moment = require('moment-timezone');
    scheduledDateTime = moment.tz(scheduledDateTimeStr, timeZone).utc().toDate();
  } else {
    // Fallback to local timezone
    scheduledDateTime = new Date(scheduledDateTimeStr);
  }
  
  const now = new Date();
  const isTimeReached = now >= scheduledDateTime;
  
  return {
    isTimeReached,
    scheduledDateTime,
    now
  };
};

/**
 * Get all pending agent scans that need to be executed
 * @returns {Promise<Array>} Array of pending agent scans
 */
const getPendingAgentScans = async () => {
  try {
    // Get all pending scans (status = false)
    const allPendingScans = await AgentScan.findAll({
      where: {
        status: false // false means pending/not executed
      },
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
    console.log("allPendingScans@@@@", allPendingScans);

    // Filter scans that should be executed now
    const now = new Date();
    console.log("now", now);
    const readyScans = allPendingScans.filter(scan => {
      return shouldExecuteScan(scan);
    });
    console.log("readyScans", readyScans);
    return readyScans;
  } catch (error) {
    throw new Error(`Error fetching pending agent scans: ${error.message}`);
  }
};

/**
 * Update agent scan status
 * @param {number} agentScanId - The agent scan ID
 * @param {boolean} status - The status to set (true for executed, false for pending)
 * @returns {Promise<void>}
 */
const updateAgentScanStatus = async (agentScanId, status) => {
  try {
    await AgentScan.update(
      { status: status ? true : false },
      { where: { id: agentScanId } }
    );
  } catch (error) {
    throw new Error(`Error updating agent scan status: ${error.message}`);
  }
};

/**
 * Check if a specific agent scan should be executed now
 * @param {Object} agentScan - The agent scan object
 * @returns {boolean} True if scan should be executed
 */
const shouldExecuteScan = (agentScan) => {
  console.log("agentScan", agentScan);
  const { start_date, time, time_zone } = agentScan;
  console.log("start_date", start_date);
  console.log("time", time);
  console.log("time_zone", time_zone);
  
  // Convert start_date to proper date format (YYYY-MM-DD)
  const dateStr = start_date instanceof Date ? start_date.toISOString().split('T')[0] : start_date.split('T')[0];
  
  // Create scheduled datetime in the specified timezone
  const scheduledDateTimeStr = `${dateStr}T${time}`;
  console.log("scheduledDateTimeStr", scheduledDateTimeStr);
  
  // Create a date object and convert to UTC for comparison
  let scheduledDateTime;
  if (time_zone) {
    // Use timezone-aware conversion
    const moment = require('moment-timezone');
    scheduledDateTime = moment.tz(scheduledDateTimeStr, time_zone).utc().toDate();
  } else {
    // Fallback to local timezone
    scheduledDateTime = new Date(scheduledDateTimeStr);
  }
  
  const now = new Date();
  console.log("now (UTC)", now);
  console.log("scheduledDateTime (UTC)", scheduledDateTime);
  console.log("shouldExecute", now >= scheduledDateTime);
  
  return now >= scheduledDateTime;
};

module.exports = {
  getEnrichedAgentScanData,
  checkScheduledTime,
  getPendingAgentScans,
  updateAgentScanStatus,
  shouldExecuteScan,
};
