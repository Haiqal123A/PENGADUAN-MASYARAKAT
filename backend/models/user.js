const { DataTypes } = require("sequelize");
const db = require("../config/database");

const User = db.define(
  "users",
  {
    name: {
      type: DataTypes.STRING,
    },

    email: {
      type: DataTypes.STRING,
      unique: true,
    },

    password: {
      type: DataTypes.STRING,
    },

    role: {
      type: DataTypes.ENUM("user", "admin", "super_admin"),
      defaultValue: "user",
    },
  },
  {
    freezeTableName: true,
    timestamps: false
  }
);

module.exports = User;