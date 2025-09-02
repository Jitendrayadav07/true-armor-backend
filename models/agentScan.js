// models/agentScan.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const AgentScan = sequelize.define(
  "agent_scan",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    agent_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "agent",
        key: "id",
      },
    },
    frequency: {
      type: DataTypes.STRING,
    },
    start_date: {
      type: DataTypes.DATE,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue : 0
    },
    time_zone: {
      type: DataTypes.STRING,
    },
    time: {
      type: DataTypes.TIME,
    }
  },
  {
    underscored: true,
    timestamps: true,
    freezeTableName: true
  }
);

module.exports = AgentScan;
