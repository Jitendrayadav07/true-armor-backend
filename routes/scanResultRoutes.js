const express = require("express");
const router = express.Router();
const scanResultValidation = require("../validations/scanResultValidation");
const scanResultController = require("../controllers/scanResultController");
const JoiMiddleWare = require('../middlewares/joi/joiMiddleware'); 

router.post("/create-scan-result",
    JoiMiddleWare(scanResultValidation.createScanResult,'body'), 
    scanResultController.handleCreateScanResult);

module.exports = router;
