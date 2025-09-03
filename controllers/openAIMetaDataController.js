const Response = require("../classes/Response");
const { OpenAIMetaData } = require("../config/db");
const OPENAI_METADATA_CONSTANTS_STATUS = require("../constants/openAIContents");

const handleCreateOpenAIMetadata = async (req, res) => {
    try {
        const { access_key, secret_key, response_format_id, headers, url } = req.body 
        const response = await OpenAIMetaData.create({ access_key, secret_key, response_format_id, headers, url });
        res.status(201).send(Response.sendResponse(true,response,OPENAI_METADATA_CONSTANTS_STATUS.OPENAI_CREATED,201));
      } catch (error) {
        res.status(500).json(Response.sendResponse(false, null, OPENAI_METADATA_CONSTANTS_STATUS.ERROR_OCCURED, 500));
      } 
};

module.exports = { handleCreateOpenAIMetadata };
