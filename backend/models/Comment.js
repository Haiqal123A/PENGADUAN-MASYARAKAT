const { DataTypes } = require("sequelize");
const db = require("../config/database");

const User = require("./User");
const Laporan = require("./Laporan");

const Comment = db.define(
  "comments",
  {
    comment: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    created_at: {
  type: DataTypes.DATE,
  defaultValue: DataTypes.NOW,
},
  },
  {
    freezeTableName: true,
    timestamps: false,
  }
);

User.hasMany(Comment, {
  foreignKey: "user_id",
});

Comment.belongsTo(User, {
  foreignKey: "user_id",
});

Laporan.hasMany(Comment, {
  foreignKey: "laporan_id",
});

Comment.belongsTo(Laporan, {
  foreignKey: "laporan_id",
});

module.exports = Comment;