const Response = require("../classes/Response");
const { AwsBedrock } = require("../config/db");
const AWS_BEDROCK_CONSTANTS_STATUS = require("../constants/awsBedrockContents");

const handleCreateAwsBedrockMetadata = async (req, res) => {
    try {
        const { access_key, secret_key, response_format_id, headers, url } = req.body 
        const response = await AwsBedrock.create({ access_key, secret_key, response_format_id, headers, url });
        res.status(201).send(Response.sendResponse(true,response,AWS_BEDROCK_CONSTANTS_STATUS.AWS_BEDROCK_CREATED,201));
      } catch (error) {
        res.status(500).json(Response.sendResponse(false, null, AWS_BEDROCK_CONSTANTS_STATUS.ERROR_OCCURED, 500));
      } 
};

module.exports = { handleCreateAwsBedrockMetadata };
