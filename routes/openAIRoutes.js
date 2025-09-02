const express = require("express");
const router = express.Router();
const openAIMetadatavalidation = require("../validations/openAIValidation");
const openAiMetaDataController = require("../controllers/openAIMetaDataController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

router.post("/create-openai",
    JoiMiddleWare(openAIMetadatavalidation.createOpenAISchema,'body'), 
    openAiMetaDataController.handleCreateOpenAIMetadata);

module.exports = router;
