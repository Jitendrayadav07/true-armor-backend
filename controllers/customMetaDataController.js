const Response = require("../classes/Response");
const { customMetadata } = require("../config/db");
const CUSTOM_CONSTANTS_STATUS = require("../constants/customContents");

const handleCreateCustomMetadata = async (req, res) => {
    try {
        const { access_key, secret_key,response_format_id, headers, url  } = req.body 
        const response = await customMetadata.create({ access_key, secret_key, response_format_id, headers, url });
        res.status(201).send(Response.sendResponse(true,response,CUSTOM_CONSTANTS_STATUS.CUSTOME_CREATED,201));
      } catch (error) {
        res.status(500).json(Response.sendResponse(false, null, CUSTOM_CONSTANTS_STATUS.ERROR_OCCURED, 500));
      } 
};

module.exports = { handleCreateCustomMetadata };
