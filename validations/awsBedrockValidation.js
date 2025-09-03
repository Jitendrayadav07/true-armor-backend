const Joi = require('joi') 

const AwsBedrockSchemaValidation = { 
    createAwsBedrockSchema: Joi.object().keys({ 
        access_key: Joi.string().required(),
        secret_key: Joi.string().required(),
        response_format_id: Joi.number().required(),
        headers: Joi.object().unknown(true).optional(),
        url: Joi.string().uri().allow(null, '').optional(),
    }),
     
}; 
module.exports = AwsBedrockSchemaValidation;
