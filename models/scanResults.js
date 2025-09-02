// models/agentConfig.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const ScanResult = sequelize.define(
      "scan_results",
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
          allowNull: false,
        },
        scan_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "agent_scan",
            key: "id",
          },
          onUpdate: "CASCADE",
          onDelete: "CASCADE",
        },
        question: {
          type: DataTypes.STRING,
        },
        answer: {
          type: DataTypes.STRING,
        }
      },
      {
        underscored: true,
        timestamps: true,
        freezeTableName: true
    }
);
    
module.exports = ScanResult;              
  