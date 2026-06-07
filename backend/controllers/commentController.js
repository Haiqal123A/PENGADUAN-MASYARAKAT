const Comment = require("../models/Comment");
const User = require("../models/User");

exports.getCommentsByLaporan = async (req, res) => {
  try {

    const comments = await Comment.findAll({
      where: {
        laporan_id: req.params.laporanId,
      },

      attributes: [
        "id",
        "comment",
        "user_id",
        "laporan_id",
        "created_at",
      ],

      include: [
        {
          model: User,
          attributes: [
            "id",
            "name",
            "email",
            "role",
          ],
        },
      ],

      order: [["id", "DESC"]],
    });

    res.json(comments);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
exports.createComment = async (req, res) => {
  try {
    const { comment } = req.body;

    await Comment.create({
      laporan_id: req.params.laporanId,
user_id: req.user.id,
      comment,
    });

    res.status(201).json({
      message: "Komentar berhasil dikirim",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateComment = async (req, res) => {
  try {

    const comment = await Comment.findByPk(
      req.params.id
    );

    if (!comment) {
      return res.status(404).json({
        message: "Komentar tidak ditemukan",
      });
    }

    // user hanya bisa edit komentarnya sendiri
    if (
      req.user.role === "user" &&
      comment.user_id !== req.user.id
    ) {
      return res.status(403).json({
        message: "Akses ditolak",
      });
    }

    await comment.update({
      comment: req.body.comment,
    });

    res.json({
      message: "Komentar berhasil diupdate",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

exports.deleteComment = async (req, res) => {
  try {

    const comment = await Comment.findByPk(
      req.params.id
    );

    if (!comment) {
      return res.status(404).json({
        message: "Komentar tidak ditemukan",
      });
    }

    // user hanya bisa hapus komentarnya sendiri
    if (
      req.user.role === "user" &&
      comment.user_id !== req.user.id
    ) {
      return res.status(403).json({
        message: "Akses ditolak",
      });
    }

    await comment.destroy();

    res.json({
      message: "Komentar berhasil dihapus",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};