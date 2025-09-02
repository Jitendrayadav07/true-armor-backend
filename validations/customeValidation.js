const Joi = require('joi') 

const CustomSchemaValidation = { 
    createCustomSchema: Joi.object().keys({ 
        access_key: Joi.string().required(),
        secret_key: Joi.string().required(),
        response_format_id: Joi.number().required(),
    }),
     
}; 
module.exports = CustomSchemaValidation;
