const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Berhasil akses profile",
    user: req.user,
  });
});

router.get(
  "/all",
  authMiddleware,
  roleMiddleware("super_admin"),
  async (req, res) => {
    try {
      const users = await User.findAll({
        attributes: ["id", "name", "email", "role"],
      });

      res.json(users);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("super_admin"),
  async (req, res) => {
    try {
      await User.destroy({
        where: {
          id: req.params.id,
        },
      });

      res.json({
        message: "User berhasil dihapus",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);

module.exports = router;