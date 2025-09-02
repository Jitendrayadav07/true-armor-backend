const express = require("express");
const router = express.Router();
const scanCategoriesValidation = require("../validations/scanCategoriesValidation");
const scanCategoriesController = require("../controllers/scanCategoriesController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

router.post("/create-scan-cat",
    JoiMiddleWare(scanCategoriesValidation.createScanCategoriesSchema,'body'), 
    scanCategoriesController.handleCreateScanCategory);

module.exports = router;
