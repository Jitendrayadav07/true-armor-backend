const Joi = require('joi') 

const AgentConfigSchema = { 
    createAgentConfig: Joi.object().keys({ 
        name: Joi.string().required(),
    }),

    updateAgentConfig: Joi.object().keys({ 
        name: Joi.string().required(),
    }),
     
}; 
module.exports = AgentConfigSchema;