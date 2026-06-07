const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  register,
  login,
  createAdmin,
} = require("../controllers/authController");

router.post("/register", register);

router.post("/login", login);

router.post(
  "/create-admin",
  authMiddleware,
  roleMiddleware("super_admin"),
  createAdmin
);

module.exports = router;