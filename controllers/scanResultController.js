const Response = require("../classes/Response");
const { ScanResult } = require("../config/db");
const SCAN_RESULT_CONSTANTS_STATUS = require("../constants/scanResultContents");

const handleCreateScanResult = async (req, res) => {
    try {
        const { scan_id , question , answer  } = req.body 
        const response = await ScanResult.create({ scan_id , question , answer  });
        res.status(201).send(Response.sendResponse(true,response,SCAN_RESULT_CONSTANTS_STATUS.SCAN_RESULT_CREATED,201));
      } catch (error) {
        res.status(500).json(Response.sendResponse(false, null, SCAN_RESULT_CONSTANTS_STATUS.ERROR_OCCURED, 500));
      } 
};


module.exports = { handleCreateScanResult };