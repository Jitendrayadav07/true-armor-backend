const express = require("express");
const router = express.Router();
const awsBedrockValidation = require("../validations/awsBedrockValidation");
const awsBedrockController = require("../controllers/awsBedrockMetaDataController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

router.post("/create-aws-bedrock",
    JoiMiddleWare(awsBedrockValidation.createAwsBedrockSchema,'body'), 
    awsBedrockController.handleCreateAwsBedrockMetadata);

module.exports = router;
