const Joi = require('joi') 

const ScanResultSchemaValidation = { 
    createScanResult: Joi.object().keys({ 
        scan_id: Joi.number().required(),
        question : Joi.string(),
        answer : Joi.string()
    }),
     
}; 
module.exports = ScanResultSchemaValidation;