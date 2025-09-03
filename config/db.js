// config/db.js
const { Sequelize } = require("sequelize");
const sequelize = require("./sequelize");


const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

//All Model File Import 
db.AgentConfig= require("../models/agentConfig");
db.Agent= require("../models/agent");
db.OpenAIMetaData= require("../models/openAIConfigMetadata");
db.AwsBedrock= require("../models/awsBedrockMetadata");
db.customMetadata= require("../models/customMetadata");
db.databricksMetadata= require("../models/databricksMetadata");
db.AgentScan= require("../models/agentScan");
db.ScanCategories= require("../models/scanCategories");
db.AgentScanCategoryMapping= require("../models/agentScanCategoryMapping");
db.ScanResult= require("../models/scanResults");

// Agent ↔ AgentConfig
db.Agent.belongsTo(db.AgentConfig, { foreignKey: "agent_config_type_id" });
db.AgentConfig.hasMany(db.Agent, { foreignKey: "agent_config_type_id" });

// Agent ↔ Metadata tables
db.Agent.hasOne(db.OpenAIMetaData, { foreignKey: "agent_id" });
db.Agent.hasOne(db.AwsBedrock, { foreignKey: "agent_id" });
db.Agent.hasOne(db.customMetadata, { foreignKey: "agent_id" });
db.Agent.hasOne(db.databricksMetadata, { foreignKey: "agent_id" });

// Agent ↔ AgentScan
db.Agent.hasMany(db.AgentScan, { foreignKey: "agent_id" });
db.AgentScan.belongsTo(db.Agent, { foreignKey: "agent_id" });

// AgentScan ↔ AgentScanCategoryMapping ↔ ScanCategories
db.AgentScan.hasMany(db.AgentScanCategoryMapping, { foreignKey: "agent_scan_id" });
db.AgentScanCategoryMapping.belongsTo(db.AgentScan, { foreignKey: "agent_scan_id" });

db.AgentScanCategoryMapping.belongsTo(db.ScanCategories, { foreignKey: "sc_id" });
db.ScanCategories.hasMany(db.AgentScanCategoryMapping, { foreignKey: "sc_id" });

// AgentScan ↔ ScanResult (optional, if required)
db.AgentScan.hasMany(db.ScanResult, { foreignKey: "agent_scan_id" });
db.ScanResult.belongsTo(db.AgentScan, { foreignKey: "agent_scan_id" });

module.exports = db;
