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

const getScanCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await ScanCategories.findByPk(id);
    res.status(200).send(Response.sendResponse(true,response,SCAN_CATEGORIES_CONSTANTS_STATUS.SCAN_CATEGORIES_FETCHED,200));
  } catch (error) {
    res.status(500).json(Response.sendResponse(false, null, SCAN_CATEGORIES_CONSTANTS_STATUS.ERROR_OCCURED, 500));
  }
};

const getScanCategories = async (req, res) => {
    try {
    const response = await ScanCategories.findAll();
    res.status(200).send(Response.sendResponse(true,response,SCAN_CATEGORIES_CONSTANTS_STATUS.SCAN_CATEGORIES_FETCHED_ALL,200));
  } catch (error) {
    res.status(500).json(Response.sendResponse(false, null, SCAN_CATEGORIES_CONSTANTS_STATUS.ERROR_OCCURED, 500));
  }
};

const handleUpdateScanCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name , parent_id } = req.body;
    const response = await ScanCategories.update({ name , parent_id }, { where: { id } });
    res.status(200).send(Response.sendResponse(true,response,SCAN_CATEGORIES_CONSTANTS_STATUS.SCAN_CATEGORIES_UPDATED,200));
  } catch (error) {
    res.status(500).json(Response.sendResponse(false, null, SCAN_CATEGORIES_CONSTANTS_STATUS.ERROR_OCCURED, 500));
  }
};

const handleDeleteScanCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await ScanCategories.destroy({ where: { id } });
    res.status(200).send(Response.sendResponse(true,response,SCAN_CATEGORIES_CONSTANTS_STATUS.SCAN_CATEGORIES_DELETED,200));
  } catch (error) {
    res.status(500).json(Response.sendResponse(false, null, SCAN_CATEGORIES_CONSTANTS_STATUS.ERROR_OCCURED, 500));
  }
};


module.exports = { handleCreateScanCategory, getScanCategoryById, getScanCategories, handleUpdateScanCategory, handleDeleteScanCategory   };