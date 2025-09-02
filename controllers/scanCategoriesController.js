const Response = require("../classes/Response");
const { ScanCategories } = require("../config/db");
const SCAN_CATEGORIES_CONSTANTS_STATUS = require("../constants/scanCategoriesContents");

const handleCreateScanCategory = async (req, res) => {
    try {
        const { name , parent_id } = req.body 
        const response = await ScanCategories.create({ name , parent_id });
        res.status(201).send(Response.sendResponse(true,response,SCAN_CATEGORIES_CONSTANTS_STATUS.SCAN_CATEGORIES_CREATED,201));
      } catch (error) {
        res.status(500).json(Response.sendResponse(false, null, SCAN_CATEGORIES_CONSTANTS_STATUS.ERROR_OCCURED, 500));
      } 
};


module.exports = { handleCreateScanCategory };