const Joi = require('joi') 

const AgentSchemaValidation = { 
    createAgentSchema: Joi.object().keys({ 
        name: Joi.string().required(),
        description : Joi.string().required(),
        agent_config_type_id : Joi.number().required(),
        tenant_id : Joi.number().required(),
    }),
     
}; 
module.exports = AgentSchemaValidation;