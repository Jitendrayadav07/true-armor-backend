// models/scanCategories.js
const { DataTypes } = require("sequelize");
const sequelize = require("../config/sequelize");

const ScanCategories = sequelize.define(
  "scan_categories",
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
    parent_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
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

module.exports = ScanCategories;
