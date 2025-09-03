// models/agentConfig.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const Agent = sequelize.define(
      "agent",
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        description: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        model: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        instructions: {
          type: DataTypes.TEXT,
          allowNull: false,
        },
        agent_config_type_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "agent_config",
            key: "id",
          },
        },
        tenant_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        }
      },
      {
        underscored: true,
        timestamps: true,
        freezeTableName: true
    }
);
    
module.exports = Agent;              
  