const express = require("express");
const router = express.Router();
const databricksValidation = require("../validations/databricksValidation");
const databricksController = require("../controllers/dataBricksMetaDataController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

router.post("/create-databricks",
    JoiMiddleWare(databricksValidation.createDatabricksSchema,'body'), 
    databricksController.handleCreateDatabricksMetadata);

module.exports = router;
