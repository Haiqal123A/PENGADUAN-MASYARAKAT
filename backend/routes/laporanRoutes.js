const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  getLaporan,
  createLaporan,
  detailLaporan,
  updateLaporan,
  deleteLaporan,
  getPublicLaporan,
} = require("../controllers/laporanController");

router.get("/", authMiddleware, getLaporan);
router.get("/public/all", authMiddleware, getPublicLaporan);
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  createLaporan
);

router.get("/:id", authMiddleware, detailLaporan);

router.put("/:id", authMiddleware, updateLaporan);

router.delete("/:id", authMiddleware, deleteLaporan);

module.exports = router;