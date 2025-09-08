const { ScanCategories, AgentScanCategoryMapping } = require("../config/db");

/**
 * Get existing scan categories by their IDs
 * @param {Array} scanIds - Array of scan category IDs
 * @returns {Promise<Array>} Array of existing scan categories with id attribute
 */
const getExistingScanCategories = async (scanIds) => {
  try {
    const existingCategories = await ScanCategories.findAll({
      where: { id: scanIds },
      attributes: ["id"],
    });
    return existingCategories;
  } catch (error) {
    throw new Error(`Error fetching scan categories: ${error.message}`);
  }
};

/**
 * Validate scan category IDs and return invalid ones
 * @param {Array} scanIds - Array of scan category IDs to validate
 * @param {Array} existingCategories - Array of existing categories from database
 * @returns {Array} Array of invalid scan category IDs
 */
const validateScanCategoryIds = (scanIds, existingCategories) => {
  const existingIds = existingCategories.map((cat) => cat.id);
  const invalidIds = scanIds.filter((id) => !existingIds.includes(id));
  return invalidIds;
};

/**
 * Create agent scan category mappings
 * @param {Array} scanIds - Array of scan category IDs
 * @param {number} agentScanId - The agent scan ID
 * @returns {Promise<Array>} Array of created mappings
 */
const createAgentScanCategoryMappings = async (scanIds, agentScanId) => {
  try {
    const mappingData = scanIds.map((scan_id) => ({
      agent_scan_id: agentScanId,
      sc_id: scan_id,
    }));

    const createdMappings = await AgentScanCategoryMapping.bulkCreate(mappingData);
    return createdMappings;
  } catch (error) {
    throw new Error(`Error creating agent scan category mappings: ${error.message}`);
  }
};

module.exports = {
  getExistingScanCategories,
  validateScanCategoryIds,
  createAgentScanCategoryMappings,
};
