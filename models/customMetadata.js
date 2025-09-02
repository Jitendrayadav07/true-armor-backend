// models/customMetadata.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const CustomMetadata = sequelize.define(
      "custom_metadata",
      {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        access_key: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        secret_key: {
            type: DataTypes.STRING,
            allowNull: false,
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
    
module.exports = CustomMetadata;              
