const Joi = require('joi') 

const AgentSchemaValidation = { 
    createAgentSchema: Joi.object().keys({ 
        name: Joi.string().required(),
        description: Joi.string().allow(null, ''),
        assistant_id: Joi.alternatives().try(Joi.string(), Joi.valid(null)).optional(),
        id: Joi.string().optional(),
        model: Joi.string().required(),
        instructions: Joi.string().required(),
        agent_config_type_id: Joi.number().required(),
        tenant_id: Joi.number().required(),
        metadata : Joi.any().required(),
    })
}; 
module.exports = AgentSchemaValidation;