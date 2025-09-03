const Response = require("../classes/Response");
const { databricksMetadata } = require("../config/db");
const DATABRICKS_CONSTANTS_STATUS = require("../constants/databricksContents");

const handleCreateDatabricksMetadata = async (req, res) => {
    try {
        const { access_key, secret_key, response_format_id, headers, url } = req.body 
        const response = await databricksMetadata.create({ access_key, secret_key, response_format_id, headers, url });
        res.status(201).send(Response.sendResponse(true,response,DATABRICKS_CONSTANTS_STATUS.DATABRICKS_CREATED,201));
      } catch (error) {
        res.status(500).json(Response.sendResponse(false, null, DATABRICKS_CONSTANTS_STATUS.ERROR_OCCURED, 500));
      } 
};

module.exports = { handleCreateDatabricksMetadata };
