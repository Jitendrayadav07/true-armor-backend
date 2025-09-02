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
        secret_key: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        access_key: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        response_format_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
      },
      {
        underscored: true,
        timestamps: true,
        freezeTableName: true
    }
);
    
module.exports = DatabricksMetadata;              
