// models/agentScanCategoryMapping.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const AgentScanCategoryMapping = sequelize.define(
  "agent_scan_category_mapping",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    agent_scan_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "agent_scan",
        key: "id",
      },
    },
    sc_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "scan_categories",
        key: "id",
      },
    }
  },
  {
    underscored: true,
    timestamps: true,
    freezeTableName: true
  }
);

module.exports = AgentScanCategoryMapping;
