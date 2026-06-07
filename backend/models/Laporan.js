const { DataTypes } = require("sequelize");
const db = require("../config/database");

const User = require("./User");
const Category = require("./Category");

const Laporan = db.define(
  "laporan",
  {
    title: {
      type: DataTypes.STRING,
    },

    description: {
      type: DataTypes.TEXT,
    },

    image: {
      type: DataTypes.STRING,
    },
    location: {
  type: DataTypes.TEXT,
  allowNull: true,
},

    status: {
      type: DataTypes.ENUM(
        "pending",
        "approved",
        "rejected"
      ),
      defaultValue: "pending",
    },

    created_at: {
      type: DataTypes.DATE,
    },

    action_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    freezeTableName: true,
    timestamps: false,
  }
);

User.hasMany(Laporan, {
  foreignKey: "user_id",
});

Laporan.belongsTo(User, {
  foreignKey: "user_id",
});

Category.hasMany(Laporan, {
  foreignKey: "category_id",
});

Laporan.belongsTo(Category, {
  foreignKey: "category_id",
});

module.exports = Laporan;