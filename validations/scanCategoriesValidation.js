const Joi = require('joi') 

const ScanCategoriesSchemaValidation = { 
    createScanCategoriesSchema: Joi.object().keys({ 
        name: Joi.string().required(),
        parent_id: Joi.number(),
    }),

    updateScanCategoriesSchema: Joi.object().keys({ 
        name: Joi.string().required(),
        parent_id: Joi.number(),
    }),
     
}; 
module.exports = ScanCategoriesSchemaValidation;
