const { DataTypes } = require("sequelize");
const db = require("../config/database");

const Category = db.define(
  "categories",
  {
    name: {
      type: DataTypes.STRING,
    },
  },
  {
    freezeTableName: true,
    timestamps: false,
  }
);

module.exports = Category;