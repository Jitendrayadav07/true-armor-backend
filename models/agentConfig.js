// models/agentConfig.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const AgentConfig = sequelize.define(
      "agent_config",
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        name: {
          type: DataTypes.STRING,
          unique: true,
          allowNull: false,
        },
      },
      {
        underscored: true,
        timestamps: true,
        freezeTableName: true
    }
);
    
module.exports = AgentConfig;              
  