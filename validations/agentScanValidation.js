const Joi = require('joi') 

const AgentScanSchemaValidation = { 
    createAgentScan: Joi.object().keys({ 
        agent_id: Joi.number().required(),
        frequency : Joi.string().required(),
        start_date : Joi.date().required(),
        time_zone : Joi.string().required(),
        time : Joi.string().required(),
        scan_ids: Joi.any().required(),
    }),
     
}; 
module.exports = AgentScanSchemaValidation;