const express = require("express");
const router = express.Router();
const customValidation = require("../validations/customeValidation");
const customController = require("../controllers/customMetaDataController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

router.post("/create-custom",
    JoiMiddleWare(customValidation.createCustomSchema,'body'), 
    customController.handleCreateCustomMetadata);

module.exports = router;
