const Laporan = require("../models/Laporan");
const User = require("../models/User");
const Category = require("../models/Category");
const Comment = require("../models/Comment");


exports.getLaporan = async (req, res) => {
  try {
    const whereCondition =
      req.user.role === "user"
        ? { user_id: req.user.id }
        : {};

    const laporan = await Laporan.findAll({
      where: whereCondition,
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          attributes: ["id", "name"],
        },
      ],
      order: [["id", "DESC"]],
    });

    res.json(laporan);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.createLaporan = async (req, res) => {
  try {
const { title, description, category_id, location } = req.body;

    await Laporan.create({
      title,
      description,
      location,
      category_id,
      user_id: req.user.id,
      image: req.file ? req.file.filename : null,
    });

    res.status(201).json({
      message: "Laporan berhasil dibuat",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.detailLaporan = async (req, res) => {
  try {
    const laporan = await Laporan.findByPk(req.params.id, {
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          attributes: ["id", "name"],
        },
      ],
    });

    res.json(laporan);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateLaporan = async (req, res) => {
  try {
    const { status } = req.body;

    await Laporan.update(
      {
        status,
        action_at: new Date(),
      },
      {
        where: {
          id: req.params.id,
        },
      }
    );

    res.json({
      message: "Status laporan berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteLaporan = async (req, res) => {
  try {
    const laporan = await Laporan.findByPk(req.params.id);

    if (!laporan) {
      return res.status(404).json({
        message: "Laporan tidak ditemukan",
      });
    }

    await Comment.destroy({
      where: {
        laporan_id: laporan.id,
      },
    });

    await laporan.destroy();

    res.json({
      message: "Laporan berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getPublicLaporan = async (req, res) => {
  try {
    const laporan = await Laporan.findAll({
      where: {
        status: ["approved", "rejected"],
      },
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
        {
          model: Category,
          attributes: ["id", "name"],
        },
      ],
      order: [["id", "DESC"]],
    });

    res.json(laporan);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};