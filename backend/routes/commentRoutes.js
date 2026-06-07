const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const commentController = require("../controllers/commentController");

router.get(
  "/:laporanId",
  authMiddleware,
  commentController.getCommentsByLaporan
);

router.post(
  "/:laporanId",
  authMiddleware,
  commentController.createComment
);

// edit komentar
router.put(
  "/:id",
  authMiddleware,
  commentController.updateComment
);

// hapus komentar
router.delete(
  "/:id",
  authMiddleware,
  commentController.deleteComment
);

module.exports = router;