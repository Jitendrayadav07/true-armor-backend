// models/databricksMetadata.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const DatabricksMetadata = sequelize.define(
      "databricks_metadata",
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
        assistant_id: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        secret_key: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        access_key: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        response_format: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        headers: {
            type: DataTypes.JSON,
            allowNull: true,
        },
        url: {
            type: DataTypes.STRING,
            allowNull: true,
        },
      },
      {
        underscored: true,
        timestamps: true,
        freezeTableName: true
    }
);
    
module.exports = DatabricksMetadata;              
